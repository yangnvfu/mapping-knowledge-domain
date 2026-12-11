#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
把国学荟萃(gxhc_genres.json)的体裁/题材替换到项目数据，替换前端「体裁分布」「诗词题材」。

替换范围(仅对 gxhc_genres.json 里存在且抓取成功的诗人)：
  - 详情分片 detail-*.json:
      genres    <- gxhc 体裁 [{name,count}, ...] (Top GENRE_TOP)
      poemTags  <- gxhc 题材名 [str, ...] (Top THEME_TOP)
      gmshGenres / gmshPoemTags  <- 原值备份(仅首次)
      genresSource = 'gxhc'
  - 索引 poets-index.json:
      genres    <- gxhc 体裁 (Top CARD_GENRE_TOP, 供卡片小标签)
  - 核查页 verify_data.js(内联 window.POET_VERIFY_DATA):
      genres / poemTags 同步

幂等：genresSource=='gxhc' 的诗人跳过详情替换(索引/核查页仍按 gxhc 数据重写，无害)。

用法:
  python tools/apply_gxhc_genres.py [--dry]
"""
import os, sys, re, json, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GXHC = os.path.join(ROOT, 'tools', 'gxhc_genres.json')
DETAIL_GLOB = os.path.join(ROOT, 'public', 'data', 'poets', 'detail-*.json')
INDEX = os.path.join(ROOT, 'public', 'data', 'poets-index.json')
VERIFY = os.path.join(ROOT, 'tools', 'verify_data.js')

GENRE_TOP = 12       # 详情「体裁分布」显示条数上限
THEME_TOP = 20       # 详情「诗词题材」显示条数上限
CARD_GENRE_TOP = 8   # 索引卡片小标签(前端只取前3, 多存无妨)
DRY = '--dry' in sys.argv


def pack_genres(items, top):
    gs = sorted(items, key=lambda x: x.get('count', 0), reverse=True)[:top]
    return [{'name': g['name'], 'count': g.get('count', 0)} for g in gs if g.get('name')]


def pack_themes(items, top):
    ts = sorted(items, key=lambda x: x.get('count', 0), reverse=True)[:top]
    return [t['name'] for t in ts if t.get('name')]


def main():
    gx = json.load(open(GXHC, encoding='utf-8'))
    # 只取抓取成功的诗人(有体裁或有题材)
    usable = {n: v for n, v in gx.items() if v.get('genres') or v.get('themes')}
    print('gxhc 可用诗人:', len(usable))

    changed_detail = 0
    skipped = 0
    matched_names = set()

    # 1) 详情分片
    for path in sorted(glob.glob(DETAIL_GLOB)):
        data = json.load(open(path, encoding='utf-8'))
        items = data.values() if isinstance(data, dict) else data
        dirty = False
        for p in items:
            if not isinstance(p, dict):
                continue
            name = p.get('name')
            if name not in usable:
                continue
            matched_names.add(name)
            if p.get('genresSource') == 'gxhc':
                skipped += 1
                continue
            v = usable[name]
            if 'gmshGenres' not in p:
                p['gmshGenres'] = p.get('genres')
                p['gmshPoemTags'] = p.get('poemTags')
            p['genres'] = pack_genres(v.get('genres', []), GENRE_TOP)
            p['poemTags'] = pack_themes(v.get('themes', []), THEME_TOP)
            p['genresSource'] = 'gxhc'
            changed_detail += 1
            dirty = True
        if dirty and not DRY:
            with open(path, 'w', encoding='utf-8') as f:
                json.dump(data, f, ensure_ascii=False)

    print('详情分片替换:', changed_detail, '| 已是gxhc跳过:', skipped)

    # 2) 索引
    idx = json.load(open(INDEX, encoding='utf-8'))
    changed_idx = 0
    for x in idx:
        name = x.get('name')
        if name not in usable:
            continue
        new_g = pack_genres(usable[name].get('genres', []), CARD_GENRE_TOP)
        if new_g and new_g != x.get('genres'):
            if not DRY:
                x['genres'] = new_g
            changed_idx += 1
    print('索引体裁更新:', changed_idx)

    # 3) 核查页
    s = open(VERIFY, encoding='utf-8').read()
    m = re.search(r'(window\.POET_VERIFY_DATA\s*=\s*)(\[.*\])(\s*;?\s*$)', s, re.S)
    verify_data = json.loads(m.group(2))
    changed_verify = 0
    for p in verify_data:
        name = p.get('name')
        if name not in usable:
            continue
        v = usable[name]
        new_g = pack_genres(v.get('genres', []), GENRE_TOP)
        new_t = pack_themes(v.get('themes', []), THEME_TOP)
        if new_g != p.get('genres') or new_t != p.get('poemTags'):
            if not DRY:
                p['genres'] = new_g
                p['poemTags'] = new_t
            changed_verify += 1
    print('核查页更新:', changed_verify)

    if not DRY:
        with open(INDEX, 'w', encoding='utf-8') as f:
            json.dump(idx, f, ensure_ascii=False, separators=(',', ':'))
        with open(VERIFY, 'w', encoding='utf-8') as f:
            f.write(m.group(1) + json.dumps(verify_data, ensure_ascii=False, separators=(',', ':')) + m.group(3))
        print('\n已写入详情分片/索引/核查页。')
        print('提示: 接下来运行 build_poet_graph.py 重建图谱(含新题材实体)。')
    else:
        print('\n[dry-run] 未写入任何文件。')

    print('\n匹配到 gxhc 的诗人:', len(matched_names), '/ gxhc总数', len(usable))


if __name__ == '__main__':
    main()
