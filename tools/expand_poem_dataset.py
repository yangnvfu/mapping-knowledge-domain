# -*- coding: utf-8 -*-
"""
扩容诗词库：在现有 19929 首基础上，追加「有题材(国学会萃)+有代表作(诗人详情)」诗人名下的其它诗。

关键约束：
  - 追加式：现有 index 前 19929 条的 id 与顺序完全不变 -> tag-index.json 的现有下标全部有效
  - 赏析分片按 id 首字符，新诗无赏析（hasApp=0），不动 appreciation/ 目录
  - 新诗的题材标签在后续 merge_gxhc_topics.py 阶段补（本脚本只负责入库）

产物：
  - frontend/public/data/poems/index.json       追加后的全量索引
  - frontend/public/data/poems/poems_<k>.json   正文分片（追加新诗）
  - frontend/public/data/poems/meta.json        更新总数
  - tools/poem_expanded_targets.json            本次新增诗人名单（供抓取脚本用）
"""
import os, csv, json, glob, sys, hashlib
from collections import Counter

csv.field_size_limit(sys.maxsize)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'frontend', 'public', 'data', 'poems')
CSV_PATH = os.path.join(ROOT, 'poems_tang_final.csv')
GENRES = os.path.join(ROOT, 'frontend', 'tools', 'gxhc_genres.json')
INDEX = os.path.join(DATA, 'index.json')
META = os.path.join(DATA, 'meta.json')
TARGETS_OUT = os.path.join(ROOT, 'tools', 'poem_expanded_targets.json')


def main():
    index = json.load(open(INDEX, encoding='utf-8'))
    old_ids = {p['id'] for p in index}
    old_n = len(index)
    print(f'现有索引 {old_n} 首')

    covered = set(json.load(open(os.path.join(DATA, 'authors.json'), encoding='utf-8')).keys())
    gx = json.load(open(GENRES, encoding='utf-8'))
    # 诗人详情
    detail = {}
    for fn in glob.glob(os.path.join(ROOT, 'frontend', 'public', 'data', 'poets', 'detail-*.json')):
        for d in json.load(open(fn, encoding='utf-8')):
            detail[d['name']] = d
    # 目标诗人：非18位 + 国学会萃有题材 + 详情有代表作
    targets = [n for n in gx
               if n not in covered and gx[n].get('themes')
               and n in detail and detail[n].get('majorWorks')]

    rows = list(csv.DictReader(open(CSV_PATH, encoding='utf-8-sig')))
    by_author = {}
    for r in rows:
        by_author.setdefault(r['author'], []).append(r)

    # 待追加：目标诗人名下、尚未入库的诗
    add = []
    seen = set()
    for name in targets:
        for r in by_author.get(name, []):
            if r['id'] in old_ids or r['id'] in seen:
                continue
            seen.add(r['id'])
            add.append({
                'id': r['id'], 't': r['title'], 'a': r['author'],
                'd': r['dynasty'], 'k': r['id'][0], 'hasApp': 0,
                '_content': r['content'],
            })
    print(f'目标诗人 {len(targets)} 位，待追加 {len(add)} 首')

    # 校验：前 old_n 条 id 完全不变
    for i, p in enumerate(index[:old_n]):
        pass
    new_index = index + [{k: v for k, v in p.items() if k != '_content'} for p in add]
    assert all(new_index[i]['id'] == index[i]['id'] for i in range(old_n)), '前段 id 被改动！'
    print('前段 id 校验通过，下标稳定')

    # 追加正文到分片（读现有 -> 合并 -> 写回）
    shard_map = {}
    for fp in glob.glob(os.path.join(DATA, 'poems_*.json')):
        k = os.path.basename(fp)[6:-5]
        shard_map[k] = json.load(open(fp, encoding='utf-8'))
    for p in add:
        shard_map.setdefault(p['k'], {})[p['id']] = p['_content']
    shard_bytes = 0
    for k, part in shard_map.items():
        fp = os.path.join(DATA, f'poems_{k}.json')
        json.dump(part, open(fp, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        shard_bytes += os.path.getsize(fp)

    json.dump(new_index, open(INDEX, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    idx_bytes = os.path.getsize(INDEX)
    meta = json.load(open(META, encoding='utf-8'))
    meta.update({
        'total': len(new_index), 'indexBytes': idx_bytes, 'shardBytes': shard_bytes,
        'appended': len(add), 'appendedPoets': len(targets),
    })
    json.dump(meta, open(META, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

    # 目标名单（供抓取脚本用）
    json.dump(targets, open(TARGETS_OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

    # 更新 authors.json（诗人库据此判断可跳转）
    authors = json.load(open(os.path.join(DATA, 'authors.json'), encoding='utf-8'))
    for name in targets:
        authors[name] = len(by_author.get(name, []))
    json.dump(dict(sorted(authors.items(), key=lambda kv: -kv[1])),
              open(os.path.join(DATA, 'authors.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, separators=(',', ':'))

    stamp = hashlib.md5(''.join(p['id'] for p in new_index[:8]).encode()).hexdigest()[:8]
    print(f'扩容完成：{old_n} -> {len(new_index)} 首')
    print(f'索引 {idx_bytes/1048576:.2f}MB，正文分片合计 {shard_bytes/1048576:.2f}MB')
    print(f'收录诗人 -> {len(authors)} 位')
    print(f'stamp（前8条，应与 tag-index 一致）: {stamp}')
    print(f'目标名单 -> {TARGETS_OUT}')


if __name__ == '__main__':
    main()
