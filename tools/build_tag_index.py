# -*- coding: utf-8 -*-
"""
生成"题材 → 诗"倒排索引，供诗人小卡点击题材后跳转到诗词库筛选。

数据来源：赏析分片里的 tg 标签（AI 辅助生成的题材/手法标签），
与诗人小卡的诗词题材同属题材语义，做归一后作为筛选依据。

产物：
  frontend/public/data/poems/tag-index.json
    {
      "n": 19929,                 index.json 中的条目总数（用于校验下标有效）
      "stamp": "<index.json 前 8 条 id 的短哈希>",
      "t": { "送别诗": [12, 34, ...], ... }   # 数组元素为 index.json 的下标
    }

用下标而不是 40 字符 sha1，可以把文件压到 ~1MB；前端按下标回查 index.json。
只保留出现次数 >= MIN_COUNT 的标签，过滤长尾噪声。
"""
import os, json, glob, hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'frontend', 'public', 'data')
INDEX = os.path.join(DATA, 'poems', 'index.json')
APP_DIR = os.path.join(DATA, 'appreciation')
OUT = os.path.join(DATA, 'poems', 'tag-index.json')

MIN_COUNT = 3


def main():
    index = json.load(open(INDEX, encoding='utf-8'))
    pos = {p['id']: i for i, p in enumerate(index)}
    stamp = hashlib.md5(''.join(p['id'] for p in index[:8]).encode()).hexdigest()[:8]

    inverted = {}
    files = sorted(glob.glob(os.path.join(APP_DIR, 'app_*.json')))
    hit = 0
    for f in files:
        shard = json.load(open(f, encoding='utf-8'))
        for pid, app in shard.items():
            i = pos.get(pid)
            if i is None:
                continue
            tags = app.get('tg') or []
            if tags:
                hit += 1
            for t in set(tags):
                inverted.setdefault(t, []).append(i)

    kept = {t: sorted(v) for t, v in inverted.items() if len(v) >= MIN_COUNT}
    kept = dict(sorted(kept.items(), key=lambda kv: -len(kv[1])))

    out = {'n': len(index), 'stamp': stamp, 'minCount': MIN_COUNT, 't': kept}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(out, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

    # 诗人库用小文件：判断某诗人是否被诗词库收录（避免为 2573 位诗人拉 2MB 索引）
    authors = {}
    for p in index:
        authors[p['a']] = authors.get(p['a'], 0) + 1
    authors = dict(sorted(authors.items(), key=lambda kv: -kv[1]))
    auth_out = os.path.join(DATA, 'poems', 'authors.json')
    json.dump(authors, open(auth_out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

    size = os.path.getsize(OUT)
    total_ref = sum(len(v) for v in kept.values())
    print(f'有标签的诗 {hit} 首')
    print(f'保留标签 {len(kept)} 个（原始 {len(inverted)}，阈值 >= {MIN_COUNT}）')
    print(f'倒排引用 {total_ref} 条')
    print(f'输出 {OUT}  {size/1024:.0f} KB')
    print(f'输出 {auth_out}  {os.path.getsize(auth_out)} B（{len(authors)} 位收录诗人）')
    print('Top20:', ', '.join(f'{t}({len(v)})' for t, v in list(kept.items())[:20]))


if __name__ == '__main__':
    main()
