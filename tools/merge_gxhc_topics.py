# -*- coding: utf-8 -*-
"""
把国学荟萃的「题材 → 诗」清单匹配到诗词库，合并进 tag-index.json。

匹配策略（按可靠性排序）：
  1. 同作者标题精确匹配（归一化后）
  2. 同作者正文前缀匹配（前 20 字，全唐诗同源最可靠）
  3. 同作者标题包含匹配（长度差 <= 4，避免"望庐山瀑布"误配"望庐山瀑布二首"）
  4. 全库标题精确匹配且唯一（应对作者异名）

产物：
  - frontend/public/data/poems/tag-index.json  追加 gmsh 题材标签（前端零改动）
  - tools/gxhc_topic_source.json               追溯：哪些 id 的哪些题材来自 gmsh
  - tools/gxhc_topic_missing.csv               缺失清单：网站有、诗词库没有的诗（供导入）
  - tools/gxhc_topic_match_report.json         匹配报告

用法：python tools/merge_gxhc_topics.py
"""
import os, re, csv, json, glob, unicodedata, hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'frontend', 'public', 'data')
POEMS = os.path.join(DATA, 'poems')
SRC = os.path.join(ROOT, 'tools', 'gxhc_topic_poems.json')
TAG_INDEX = os.path.join(POEMS, 'tag-index.json')
SOURCE_OUT = os.path.join(ROOT, 'tools', 'gxhc_topic_source.json')
MISSING_OUT = os.path.join(ROOT, 'tools', 'gxhc_topic_missing.csv')
REPORT_OUT = os.path.join(ROOT, 'tools', 'gxhc_topic_match_report.json')


def norm(s):
    """正文/标题归一化：NFKC + 去标点 + 去空白"""
    s = unicodedata.normalize('NFKC', s or '')
    s = re.sub(r'\s+', '', s)
    return re.sub(r'[，。；：？！、“”‘’（）《》·—…,.;:?!"\'()\[\]{}]', '', s)


def main():
    if not os.path.exists(SRC):
        raise SystemExit(f'缺少母本 {SRC}，请先运行 fetch_gxhc_topic_poems.py')

    raw = json.load(open(SRC, encoding='utf-8'))
    idx = json.load(open(os.path.join(POEMS, 'index.json'), encoding='utf-8'))
    tag = json.load(open(TAG_INDEX, encoding='utf-8'))

    # 校验 index 未变（stamp 对前 8 条 id 做哈希）
    stamp = hashlib.md5(''.join(p['id'] for p in idx[:8]).encode()).hexdigest()[:8]
    if tag.get('stamp') != stamp:
        raise SystemExit('index.json 已变化，请重跑 build_tag_index.py 后再合并')

    contents = {}
    for f in glob.glob(os.path.join(POEMS, 'poems_*.json')):
        contents.update(json.load(open(f, encoding='utf-8')))

    # 按作者建索引
    by_author = {}
    for i, p in enumerate(idx):
        by_author.setdefault(p['a'], []).append(i)
    # 同作者标题表 / 正文表
    title_map = {}   # (author, norm_title) -> [下标]
    body_map = {}    # (author, body20) -> [下标]
    for a, inds in by_author.items():
        tm, bm = {}, {}
        for i in inds:
            p = idx[i]
            nt = norm(p['t'])
            if nt:
                tm.setdefault(nt, []).append(i)
            nc = norm(contents.get(p['id'], ''))
            if len(nc) >= 12:
                bm.setdefault(nc[:20], []).append(i)
        title_map[a], body_map[a] = tm, bm
    # 全库标题表（唯一匹配用）
    global_title = {}
    for i, p in enumerate(idx):
        nt = norm(p['t'])
        if nt:
            global_title.setdefault(nt, []).append(i)

    # tag-index 的下标倒排 → id->set(tags) 方便追加
    id_tags = {}
    for t, inds in tag['t'].items():
        for i in inds:
            id_tags.setdefault(i, set()).add(t)

    source = {}       # id -> {topic: {'src':'gxhc','t':原始标题,'u':url}}
    missing = []      # 缺失清单
    stats = {'total': 0, 'by_title': 0, 'by_body': 0, 'by_contain': 0, 'by_global': 0, 'unmatched': 0}
    stat_by_topic = {}

    for poet, topics in raw.items():
        for topic, items in topics.items():
            ts = stat_by_topic.setdefault(topic, {'total': 0, 'matched': 0})
            for it in items:
                stats['total'] += 1
                ts['total'] += 1
                nt = norm(it['t'])
                nc = norm(it['c'])
                candidates = []
                method = None

                # 1) 同作者标题精确
                candidates = title_map.get(poet, {}).get(nt, [])
                if candidates:
                    method = 'by_title'
                # 2) 同作者正文前缀
                if not method and len(nc) >= 12:
                    for k, v in body_map.get(poet, {}).items():
                        if nc.startswith(k) or k.startswith(nc[:20]):
                            candidates = v
                            method = 'by_body'
                            break
                # 3) 同作者标题包含（长度差 <= 4）
                if not method:
                    for k, v in title_map.get(poet, {}).items():
                        if abs(len(k) - len(nt)) > 4:
                            continue
                        if nt in k or k in nt:
                            candidates = v
                            method = 'by_contain'
                            break
                # 4) 全库标题精确且唯一
                if not method:
                    g = global_title.get(nt, [])
                    if len(g) == 1:
                        candidates = g
                        method = 'by_global'

                if not candidates:
                    stats['unmatched'] += 1
                    missing.append({
                        '诗人': poet, '题材': topic, '标题': it['t'],
                        '正文': it['c'][:200], '来源': it.get('u', '')
                    })
                    continue

                stats[method] += 1
                ts['matched'] += 1
                for i in candidates:
                    id_tags.setdefault(i, set()).add(topic)
                    pid = idx[i]['id']
                    source.setdefault(pid, {})[topic] = {
                        'src': 'gxhc', 't': it['t'], 'u': it.get('u', '')
                    }

    # 写回 tag-index（合并 gmsh 标签，全量重建 t）
    merged = {}
    for i, tags in id_tags.items():
        if 0 <= i < len(idx):
            for t in tags:
                merged.setdefault(t, []).append(i)
    tag['t'] = {t: sorted(v) for t, v in sorted(merged.items(), key=lambda kv: -len(kv[1]))}
    json.dump(tag, open(TAG_INDEX, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

    json.dump(source, open(SOURCE_OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    with open(MISSING_OUT, 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.DictWriter(f, fieldnames=['诗人', '题材', '标题', '正文', '来源'])
        w.writeheader()
        w.writerows(missing)

    report = {
        'stats': stats,
        'matched_pct': round(100 * (stats['total'] - stats['unmatched']) / max(1, stats['total']), 1),
        'tag_count': len(tag['t']),
        'id_with_tags': len(id_tags),
        'poems_with_gxhc_topic': len(source),
        'missing_count': len(missing),
        'by_topic': dict(sorted(stat_by_topic.items(), key=lambda kv: -kv[1]['total'])),
    }
    json.dump(report, open(REPORT_OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

    print('匹配统计:', json.dumps(stats, ensure_ascii=False))
    print(f"匹配率 {report['matched_pct']}%")
    print(f"新增题材诗 {len(source)} 首，标签总数 {len(tag['t'])}")
    print(f'tag-index.json {os.path.getsize(TAG_INDEX)/1024:.0f} KB')
    print(f'缺失清单 {len(missing)} 条 -> {MISSING_OUT}')
    print('庐山相关:', {t: v for t, v in stat_by_topic.items() if '庐山' in t})


if __name__ == '__main__':
    main()
