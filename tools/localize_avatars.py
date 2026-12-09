# -*- coding: utf-8 -*-
"""
头像本地化脚本

把 detail 分片里指向 Wikimedia Commons 的远程头像
（Special:FilePath/xxx.jpg）下载到 public/avatars/，
并把数据里的 avatar 改成本地路径 /avatars/<id>.<ext>。

为什么这么做：
- 远程头像是境外资源，且有 302 重定向，国内访问慢/不稳定；
- 本地化后走静态资源，秒开、可离线演示。

用法：
    python tools/localize_avatars.py            # 下载全部
    python tools/localize_avatars.py --force     # 覆盖已存在并重写数据
    python tools/localize_avatars.py --workers 6 # 并发数

注意：重新运行 tools/build_dataset.py 会覆盖分片、恢复远程 URL，
      之后需要再跑一次本脚本。
"""

import argparse
import glob
import json
import os
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, 'public', 'data')
AVATAR_DIR = os.path.join(ROOT, 'public', 'avatars')

EXT_MAP = {
    'image/jpeg': '.jpg',
    'image/jpg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/gif': '.gif',
    'image/svg+xml': '.svg',
}

HEADERS = {'User-Agent': 'PoetryKG-course-project/1.0 (educational use)'}


def shard_files():
    return sorted(glob.glob(os.path.join(DATA_DIR, 'poets', 'detail-*.json')))


def sync_index_avatars():
    """把分片里已本地化的 avatar 合并进 poets-index.json，供卡片列表使用。"""
    local = {}
    for f in shard_files():
        with open(f, encoding='utf-8') as fp:
            for p in json.load(fp):
                av = p.get('avatar') or ''
                if av.startswith('/avatars/'):
                    local[p['id']] = av

    index_path = os.path.join(DATA_DIR, 'poets-index.json')
    with open(index_path, encoding='utf-8') as fp:
        index = json.load(fp)

    added = 0
    for p in index:
        av = local.get(p['id'])
        if av and p.get('avatar') != av:
            p['avatar'] = av
            added += 1

    if added:
        with open(index_path, 'w', encoding='utf-8') as fp:
            json.dump(index, fp, ensure_ascii=False, separators=(',', ':'))
    return added, len(local)


def collect_targets():
    """收集 {id: 远程 url}"""
    targets = {}
    for f in shard_files():
        with open(f, encoding='utf-8') as fp:
            for p in json.load(fp):
                av = p.get('avatar') or ''
                if av.startswith('http'):
                    targets[p['id']] = av
    return targets


def thumb_url(url, width):
    """给 Wikimedia 的 Special:FilePath 追加 width 参数，取缩略图。"""
    if '?' in url:
        base, query = url.split('?', 1)
        params = dict(urllib.parse.parse_qsl(query))
        params['width'] = str(width)
        return base + '?' + urllib.parse.urlencode(params)
    return '%s?width=%d' % (url, width)


def download_one(pid, url, width, retries=2):
    """下载单张，返回 (pid, 本地相对路径, 字节数) 或抛异常。"""
    last_err = None
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(thumb_url(url, width), headers=HEADERS)
            with urllib.request.urlopen(req, timeout=40) as resp:
                data = resp.read()
                ctype = (resp.headers.get('Content-Type') or '').split(';')[0].strip().lower()
            if not data:
                raise ValueError('empty body')
            ext = EXT_MAP.get(ctype, '.jpg')
            fn = pid + ext
            with open(os.path.join(AVATAR_DIR, fn), 'wb') as fp:
                fp.write(data)
            return pid, 'avatars/' + fn, len(data)
        except Exception as e:  # noqa: BLE001
            last_err = e
            if attempt < retries:
                time.sleep(1.0 + attempt)
    raise last_err


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--force', action='store_true', help='覆盖已存在文件并重写数据')
    ap.add_argument('--workers', type=int, default=5, help='并发数')
    ap.add_argument('--width', type=int, default=400, help='缩略图宽度')
    args = ap.parse_args()

    os.makedirs(AVATAR_DIR, exist_ok=True)
    targets = collect_targets()
    print('待本地化头像: %d 张，并发 %d，宽度 %dpx' % (len(targets), args.workers, args.width))

    results = {}   # id -> 本地相对路径
    fails = []     # (id, err)

    # 已完成且文件存在的直接复用（除非 --force）
    pending = {}
    for pid, url in targets.items():
        if not args.force:
            existing = glob.glob(os.path.join(AVATAR_DIR, pid + '.*'))
            if existing:
                results[pid] = 'avatars/' + os.path.basename(existing[0])
                continue
        pending[pid] = url

    print('需要下载: %d 张' % len(pending))

    done = 0
    with ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        futures = {
            pool.submit(download_one, pid, url, args.width): pid
            for pid, url in pending.items()
        }
        for fut in as_completed(futures):
            pid = futures[fut]
            done += 1
            try:
                rpid, rel, size = fut.result()
                results[rpid] = rel
                print('[%d/%d] OK %s %s %dKB' % (done, len(pending), rpid, rel, size // 1024), flush=True)
            except Exception as e:  # noqa: BLE001
                fails.append((pid, '%s: %s' % (type(e).__name__, str(e)[:80])))
                print('[%d/%d] FAIL %s %s' % (done, len(pending), pid, e), flush=True)

    # 改写分片：把远程 avatar 换成本地路径
    changed_shards = 0
    changed_entries = 0
    for f in shard_files():
        with open(f, encoding='utf-8') as fp:
            arr = json.load(fp)
        dirty = False
        for p in arr:
            pid = p['id']
            if pid in results and (p.get('avatar') or '').startswith('http'):
                p['avatar'] = '/' + results[pid]
                dirty = True
                changed_entries += 1
        if dirty:
            with open(f, 'w', encoding='utf-8') as fp:
                json.dump(arr, fp, ensure_ascii=False, separators=(',', ':'))
            changed_shards += 1

    print('---')
    print('成功: %d, 失败: %d, 改写分片: %d, 改写条目: %d'
          % (len(results), len(fails), changed_shards, changed_entries))

    indexed, total_local = sync_index_avatars()
    print('索引头像: 新增/更新 %d 条（分片共 %d 张本地头像）' % (indexed, total_local))

    if fails:
        print('失败清单:')
        for pid, err in fails:
            print('  ', pid, err)
        sys.exit(1)


if __name__ == '__main__':
    main()
