# -*- coding: utf-8 -*-
"""
将 tang_famous_poems.csv 的 19929 首诗词拆成前端可加载的数据：

  public/data/poems/index.json     轻量索引 [{id,t,a,d,k}]（t标题 a作者 d朝代 k分片key）
  public/data/poems/poems_<k>.json 正文分片 {id: content}
  public/data/poems/meta.json      总数等元信息

分片 key = id 首字符（sha1 hex -> 0-9a-f 共 16 片），与赏析分片 appreciation/app_<k>.json 对齐。
"""
import os, csv, json, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV_PATH = os.path.join(ROOT, 'poems', 'tang_famous_poems.csv')
# Vite 根是 frontend/，静态资源必须落在 frontend/public 下
OUT_DIR = os.path.join(ROOT, 'frontend', 'public', 'data', 'poems')

def main():
    rows = list(csv.DictReader(open(CSV_PATH, encoding='utf-8-sig')))
    os.makedirs(OUT_DIR, exist_ok=True)

    # 读取赏析母本，标记哪些 id 有赏析（供前端决定是否显示"赏析"按钮）
    app_ids = set()
    app_full = os.path.join(ROOT, 'tools', '_appreciation_full.json')
    if os.path.exists(app_full):
        app_ids = set(json.load(open(app_full, encoding='utf-8')).keys())
        print('有赏析的诗数', len(app_ids))

    index = []
    shards = collections.defaultdict(dict)
    for r in rows:
        cid = r['id']
        k = cid[0]
        index.append({
            'id': cid,
            't': r['title'],
            'a': r['author'],
            'd': r['dynasty'],
            'k': k,
            'hasApp': 1 if cid in app_ids else 0,
        })
        shards[k][cid] = r['content']

    total = 0
    for k, part in sorted(shards.items()):
        fp = os.path.join(OUT_DIR, 'poems_%s.json' % k)
        json.dump(part, open(fp, 'w', encoding='utf-8'),
                  ensure_ascii=False, separators=(',', ':'))
        total += os.path.getsize(fp)
        print('  poems_%s.json  %d 首  %.2fMB' % (k, len(part), os.path.getsize(fp) / 1048576))

    idx_fp = os.path.join(OUT_DIR, 'index.json')
    json.dump(index, open(idx_fp, 'w', encoding='utf-8'),
              ensure_ascii=False, separators=(',', ':'))
    meta = {
        'total': len(rows),
        'shards': len(shards),
        'indexBytes': os.path.getsize(idx_fp),
        'shardBytes': total,
    }
    json.dump(meta, open(os.path.join(OUT_DIR, 'meta.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, indent=2)
    print('\n索引 %d 条 %.2fMB；正片合计 %.2fMB；总数 %d'
          % (len(index), os.path.getsize(idx_fp) / 1048576, total / 1048576, len(rows)))

if __name__ == '__main__':
    main()
