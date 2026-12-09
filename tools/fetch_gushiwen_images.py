#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
从古诗文网开源镜像 (shanmh47/poetry, GPL-3.0) 补齐诗人头像。

默认：只补「诗人图谱 49 位中尚无头像」的诗人（试点模式）。
--all：补诗人库全部 2573 位中「尚无头像且源站有图」的诗人（全量模式）。
两种模式都绝不覆盖已有的 Wikidata 真像；幂等可重跑。

源文件：_data_probe/LCPoet.json（3154 位诗人，image 字段指向 image_<id>.jpg）

用法：
    python tools/fetch_gushiwen_images.py                    # 试点：图谱 49 位
    python tools/fetch_gushiwen_images.py --all              # 全量：最多约 309 位
    python tools/fetch_gushiwen_images.py --all --dry-run    # 全量试跑，不下载
    python tools/fetch_gushiwen_images.py --all --workers 6  # 并发下载数
"""

import argparse
import ast
import json
import os
import re
import struct
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PROBE = os.path.dirname(ROOT)
POET_JSON = os.path.join(DATA_PROBE, '_data_probe', 'LCPoet.json')
INDEX_PATH = os.path.join(ROOT, 'public', 'data', 'poets-index.json')
AVATAR_DIR = os.path.join(ROOT, 'public', 'avatars')
REPORT_PATH = os.path.join(ROOT, 'tools', 'gushiwen_avatar_report.md')

RAW_BASE = 'https://raw.githubusercontent.com/shanmh47/poetry/master/image/'
PROXY_PREFIX = 'https://ghfast.top/'


def poet_names_from_build_script():
    """从 build_poet_graph.py 里读取 POET_NAMES，保持单一名单源"""
    src_path = os.path.join(ROOT, 'tools', 'build_poet_graph.py')
    with open(src_path, encoding='utf-8') as f:
        tree = ast.parse(f.read())
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(
            isinstance(t, ast.Name) and t.id == 'POET_NAMES' for t in node.targets
        ):
            return ast.literal_eval(node.value)
    raise RuntimeError('build_poet_graph.py 中未找到 POET_NAMES')


def image_size(data):
    """读取 JPEG/PNG 尺寸，返回 (宽, 高)；无法识别返回 None"""
    if data[:8] == b'\x89PNG\r\n\x1a\n':
        w, h = struct.unpack('>II', data[16:24])
        return (w, h)
    if data[:2] == b'\xff\xd8':
        i = 2
        while i < len(data) - 9:
            if data[i] != 0xFF:
                i += 1
                continue
            marker = data[i + 1]
            i += 2
            if marker in (0xD8, 0xD9, 0x01) or 0xD0 <= marker <= 0xD7:
                continue
            length = struct.unpack('>H', data[i:i + 2])[0]
            if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                h, w = struct.unpack('>HH', data[i + 3:i + 7])
                return (w, h)
            i += length
    return None


def fetch(url, dest, tries=3):
    """下载图片，优先代理，失败回退直连；返回图片字节"""
    candidates = [PROXY_PREFIX + url, url]
    last = None
    for candidate in candidates:
        for attempt in range(tries):
            try:
                req = urllib.request.Request(candidate, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(req, timeout=40) as resp:
                    data = resp.read()
                if len(data) < 1000:
                    raise ValueError('文件过小: %d bytes' % len(data))
                if not image_size(data):
                    raise ValueError('不是可识别的图片')
                with open(dest, 'wb') as f:
                    f.write(data)
                return data
            except Exception as e:
                last = e
                if attempt < tries - 1:
                    time.sleep(1 + attempt)
    raise RuntimeError('下载失败: %s (%s)' % (url, last))


def patch_json(path, avatars):
    """把 avatar 路径写回紧凑格式的 JSON，返回改动条数"""
    with open(path, encoding='utf-8') as f:
        rows = json.load(f)
    changed = 0
    for row in rows:
        if row.get('id') in avatars and not row.get('avatar'):
            row['avatar'] = avatars[row['id']]
            changed += 1
    if changed:
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(rows, f, ensure_ascii=False, separators=(',', ':'))
    return changed


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--all', action='store_true', help='全量补齐（诗人库所有缺头像且有源的诗人）')
    parser.add_argument('--dry-run', action='store_true', help='只匹配并打印，不下载不回写')
    parser.add_argument('--limit', type=int, default=0, help='只处理前 N 位（试跑用）')
    parser.add_argument('--workers', type=int, default=6, help='并发下载数（默认 6）')
    args = parser.parse_args()

    with open(POET_JSON, encoding='utf-8') as f:
        source = json.load(f)
    with open(INDEX_PATH, encoding='utf-8') as f:
        index = json.load(f)

    if args.all:
        # 全量：诗人库中所有无头像者
        targets = [p for p in index if not p.get('avatar')]
        scope = '全量诗人库'
    else:
        names = set(poet_names_from_build_script())
        targets = [p for p in index if p.get('name') in names and not p.get('avatar')]
        scope = '图谱 49 位'
    if args.limit:
        targets = targets[:args.limit]

    print('模式: %s | 诗人库总数: %d | 待补(无头像): %d' % (scope, len(index), len(targets)))
    print('---')

    source_by_name = {}
    for item in source:
        name = item.get('name')
        if name:
            source_by_name.setdefault(name, item)

    matched, skipped = [], []
    for poet in targets:
        src = source_by_name.get(poet['name'])
        url = (src or {}).get('image')
        m = re.search(r'image_(\d+)\.jpg', url or '')
        if not m:
            skipped.append((poet, '源站无图'))
            continue
        matched.append((poet, m.group(1)))

    print('可下载: %d | 源站无图: %d' % (len(matched), len(skipped)))

    if args.dry_run:
        for poet, image_id in matched[:20]:
            print('  待下载 %-8s %-7s -> image_%s.jpg' % (poet['name'], poet['id'], image_id))
        if len(matched) > 20:
            print('  ... 其余 %d 位省略' % (len(matched) - 20))
        return

    os.makedirs(AVATAR_DIR, exist_ok=True)

    def download_one(item):
        poet, image_id = item
        dest_name = '%s.jpg' % poet['id']
        dest = os.path.join(AVATAR_DIR, dest_name)
        try:
            data = fetch(RAW_BASE + 'image_%s.jpg' % image_id, dest, tries=2)
            w, h = image_size(data)
            return ('ok', poet, image_id, dest_name, w, h, len(data))
        except Exception as e:
            return ('fail', poet, image_id, str(e))

    avatars, report, failed = {}, [], []
    done = 0
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        futures = [ex.submit(download_one, item) for item in matched]
        for fu in as_completed(futures):
            r = fu.result()
            done += 1
            if r[0] == 'ok':
                _, poet, image_id, dest_name, w, h, size = r
                avatars[poet['id']] = '/avatars/' + dest_name
                report.append((poet['name'], poet['id'], image_id, '%dx%d' % (w, h), size, '成功'))
            else:
                _, poet, image_id, err = r
                failed.append((poet['name'], err))
            if done % 20 == 0 or done == len(matched):
                print('  进度 %d/%d (成功 %d, 失败 %d)' % (done, len(matched), len(report), len(failed)))

    # 回写索引和所有详情分片
    index_changed = patch_json(INDEX_PATH, avatars)
    shard_changed = 0
    shard_files = []
    for sub in ('poets',):
        shard_files += [
            os.path.join(ROOT, 'public', 'data', sub, f)
            for f in os.listdir(os.path.join(ROOT, 'public', 'data', sub))
            if f.startswith('detail-') and f.endswith('.json')
        ]
    for path in sorted(shard_files):
        shard_changed += patch_json(path, avatars)

    # 生成核对报告
    lines = [
        '# 古诗文网头像补齐核对清单',
        '',
        '来源：古诗文网（经 [javayhu/poetry](https://github.com/javayhu/poetry) 整理，',
        '当前使用 fork `shanmh47/poetry`，GPL-3.0）。模式：**%s**；不覆盖已有 Wikidata 真像。' % scope,
        '',
        '| 姓名 | 项目 ID | 来源图片 | 尺寸 | 大小 | 状态 |',
        '|---|---|---|---|---|---|',
    ]
    for row in report:
        lines.append('| %s | %s | image_%s.jpg | %s | %dB | %s |' % row)
    for name, err in failed:
        lines.append('| %s | — | — | — | — | 下载失败：%s |' % (name, err))
    lines += [
        '',
        '共补齐 %d 位（源站无图跳过 %d 位）；索引改动 %d 条，详情分片改动 %d 条。' % (
            len(report), len(skipped), index_changed, shard_changed),
        '',
        '> 提示：这些图片多为 105×150 小图，适合图谱圆形节点与卡片头像；',
        '> 详情弹窗大尺寸展示会略糊。如发现错配，删除对应 `public/avatars/<项目ID>.jpg` 并清空数据中的 avatar 字段即可回退。',
        '',
    ]
    with open(REPORT_PATH, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))

    print('---')
    print('完成: 成功 %d, 失败 %d, 源站无图 %d' % (len(report), len(failed), len(skipped)))
    print('索引改动 %d 条, 分片改动 %d 条' % (index_changed, shard_changed))
    print('核对清单: %s' % REPORT_PATH)
    if failed:
        sys.exit(2)


if __name__ == '__main__':
    main()
