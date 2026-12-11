# -*- coding: utf-8 -*-
"""
为诗人批量补齐 Wikidata 官方画像（P18）。

流程：
1. 读 detail 分片，找「有 wikidataId、但还没有 avatar」的诗人；
2. 用 wbgetentities 小批(20)查 P18 文件名（commonsMedia）；
3. 拼 Special:FilePath 链接，下载 400px 缩略图到 public/avatars/<id>.<ext>；
4. 回写分片 avatar，并把本地头像合并进 poets-index.json。

特性：幂等（已有 avatar 跳过）、失败重试、可反复运行补齐遗漏。
网络不稳（www.wikidata.org 偶发 SSL EOF），失败批次可再跑一次本脚本。

用法：
    python tools/fetch_wikidata_images.py
    python tools/fetch_wikidata_images.py --limit 100   # 只处理前 100 个候选（调试）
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
API = 'https://www.wikidata.org/w/api.php'
UA = 'PoetryKG-course-project/1.0 (educational)'
EXT_MAP = {
    'image/jpeg': '.jpg', 'image/jpg': '.jpg', 'image/png': '.png',
    'image/webp': '.webp', 'image/gif': '.gif', 'image/svg+xml': '.svg',
}


def shard_files():
    return sorted(glob.glob(os.path.join(DATA_DIR, 'poets', 'detail-*.json')))


def norm_qid(q):
    q = str(q).strip()
    if not q:
        return ''
    return q if q.startswith('Q') else 'Q' + q


def collect_candidates():
    """返回 {id: qid}，只包含有 QID 且尚无 avatar 的诗人。"""
    out = {}
    for f in shard_files():
        with open(f, encoding='utf-8') as fp:
            for p in json.load(fp):
                q = norm_qid(p.get('wikidataId'))
                if q and not p.get('avatar'):
                    out[p['id']] = q
    return out


def fetch_p18_batch(qids, retries=3):
    """返回 {qid: 文件名}"""
    params = {
        'action': 'wbgetentities',
        'ids': '|'.join(qids),
        'props': 'claims',
        'format': 'json',
    }
    url = API + '?' + urllib.parse.urlencode(params)
    last = None
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                data = json.load(r)
            ents = data.get('entities', {})
            result = {}
            for q in qids:
                claims = ents.get(q, {}).get('claims', {})
                p18 = claims.get('P18')
                if p18:
                    try:
                        val = p18[0]['mainsnak']['datavalue']['value']
                    except (KeyError, IndexError, TypeError):
                        continue
                    fn = val[5:] if isinstance(val, str) and val.startswith('File:') else val
                    if fn:
                        result[q] = fn
            return result
        except Exception as e:  # noqa: BLE001
            last = e
            if attempt < retries:
                time.sleep(2 + attempt * 2)
    print('  批次失败:', type(last).__name__, str(last)[:70], flush=True)
    return {}


def filepath_url(filename, width=400):
    fn = filename[5:] if filename.startswith('File:') else filename
    return 'https://commons.wikimedia.org/wiki/Special:FilePath/%s?width=%d' % (
        urllib.parse.quote(fn), width)


def download(pid, filename, width=400, retries=3):
    """下载并保存，返回 (pid, '/avatars/x.ext', bytes) 或抛异常。"""
    url = filepath_url(filename, width)
    last = None
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=45) as r:
                data = r.read()
                ctype = (r.headers.get('Content-Type') or '').split(';')[0].strip().lower()
            if not data:
                raise ValueError('empty')
            ext = EXT_MAP.get(ctype, '.jpg')
            with open(os.path.join(AVATAR_DIR, pid + ext), 'wb') as fp:
                fp.write(data)
            return pid, '/avatars/' + pid + ext, len(data)
        except Exception as e:  # noqa: BLE001
            last = e
            if attempt < retries:
                time.sleep(1.5 + attempt)
    raise last


def sync_data(results):
    """把 results {id: '/avatars/x'} 写回分片，并合并进索引。"""
    changed_entries = 0
    for f in shard_files():
        with open(f, encoding='utf-8') as fp:
            arr = json.load(fp)
        dirty = False
        for p in arr:
            av = results.get(p['id'])
            if av and p.get('avatar') != av:
                p['avatar'] = av
                dirty = True
                changed_entries += 1
        if dirty:
            with open(f, 'w', encoding='utf-8') as fp:
                json.dump(arr, fp, ensure_ascii=False, separators=(',', ':'))

    # 合并进索引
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
    return changed_entries, len(local)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--workers', type=int, default=5)
    ap.add_argument('--width', type=int, default=400)
    args = ap.parse_args()

    os.makedirs(AVATAR_DIR, exist_ok=True)
    cands = collect_candidates()
    items = list(cands.items())
    if args.limit:
        items = items[:args.limit]
    print('候选诗人(有QID无头像): %d' % len(items), flush=True)

    # 1) 查 P18
    qid_to_file = {}
    BATCH = 20
    for i in range(0, len(items), BATCH):
        batch = items[i:i + BATCH]
        qids = [q for _, q in batch]
        got = fetch_p18_batch(qids)
        qid_to_file.update(got)
        print('  查 P18 %d/%d，累计有图 %d' % (min(i + BATCH, len(items)), len(items), len(qid_to_file)), flush=True)
        time.sleep(0.4)

    # 2) 下载
    tasks = [(pid, qid_to_file[q]) for pid, q in items if q in qid_to_file]
    print('待下载画像: %d 张，并发 %d' % (len(tasks), args.workers), flush=True)
    results, fails = {}, []
    done = 0
    with ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        futs = {pool.submit(download, pid, fn, args.width): pid for pid, fn in tasks}
        for fut in as_completed(futs):
            pid = futs[fut]
            done += 1
            try:
                rpid, rel, size = fut.result()
                results[rpid] = rel
                if done % 10 == 0 or done == len(tasks):
                    print('  下载 %d/%d，成功 %d' % (done, len(tasks), len(results)), flush=True)
            except Exception as e:  # noqa: BLE001
                fails.append((pid, '%s:%s' % (type(e).__name__, str(e)[:50])))

    # 3) 回写
    entries, total_local = sync_data(results)
    print('---')
    print('新增头像: %d，下载失败: %d，回写条目: %d，分片本地头像总数: %d'
          % (len(results), len(fails), entries, total_local))
    if fails:
        print('失败(可重跑补齐):', ', '.join(p for p, _ in fails[:30]))


if __name__ == '__main__':
    main()
