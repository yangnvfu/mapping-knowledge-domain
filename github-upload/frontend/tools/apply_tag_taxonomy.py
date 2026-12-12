# -*- coding: utf-8 -*-
"""
按语义重建诗人小卡的标签分组（题材/载体/表达方式/风格/选集/体式/时令…）。

背景：诗人详情的 poemTags 是从国学荟萃 themes 直接摊平来的，300+ 个名字里
混着体裁（乐府）、载体（题壁诗）、表达方式（借景抒情）、风格（婉约）、
选集（唐诗三百首）、词牌（菩萨蛮）等不同维度，前端只能一股脑显示成
「诗词题材」。

本脚本：
  1. 取 gxhc 的 themes / cipai 结构化字段（旧诗人退回 poemTags）；
  2. 用 poem_tag_taxonomy.py 给每个标签定类；
  3. 体裁类（乐府等）并入 genres，不再作为标签；
  4. 选集类整类丢弃（anthologies 只说明选本归属，无法按诗筛选）；
  5. 输出 tagGroups = [{key, tags:[{name,count}]}, ...]，前端按组渲染；
  6. 同步重建平铺 poemTags（去掉体裁与选集）供跳转/图谱使用。

用法：python tools/apply_tag_taxonomy.py [--dry]
"""
import os
import sys
import json
import glob
import collections

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import poem_tag_taxonomy as tx

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DETAIL_GLOB = os.path.join(ROOT, 'public', 'data', 'poets', '*.json')
GXHC = os.path.join(ROOT, 'tools', 'gxhc_genres.json')

GENRE_TOP = 12          # 体裁分布展示条数
CONTENT_TAG_TOP = 20    # 内容类标签上限（与原 poemTags 体量一致）
CIPAI_TOP = 3           # 词牌展示上限
DRY = '--dry' in sys.argv

# 体裁归一：相和歌辞/乐府三绝 都是乐府体式
GENRE_ALIAS = {'相和歌辞': '乐府', '乐府三绝': '乐府'}


def merge_genres(base, extra):
    """合并体裁计数，应用别名、剔除伪体裁，降序返回 Top N。"""
    acc = collections.Counter()
    for g in base or []:
        name = GENRE_ALIAS.get(g.get('name'), g.get('name'))
        if name in tx.GENRE_KEEP:
            acc[name] += int(g.get('count') or 0)
    for name, cnt in extra:
        name = GENRE_ALIAS.get(name, name)
        if name in tx.GENRE_KEEP:
            acc[name] += cnt
    items = acc.most_common(GENRE_TOP)
    return [{'name': n, 'count': c} for n, c in items]


def build_entries(poet, gx):
    """返回 [(标签, 数量或None, 类别)]，已排除体裁类。"""
    entries = []
    genre_extra = []

    if gx:
        for t in gx.get('themes') or []:
            name = (t.get('name') or '').strip()
            if not name:
                continue
            cat = tx.classify(name)
            cnt = int(t.get('count') or 0)
            if cat == '体裁':
                genre_extra.append((name, cnt))
                continue
            if name in tx.DROP_TAGS:
                continue
            entries.append((name, cnt, cat))
        # 选集（anthologies）整类不入库，见 poem_tag_taxonomy.DROP_CATEGORIES
        for t in (gx.get('cipai') or [])[:CIPAI_TOP]:
            name = (t.get('name') or '').strip()
            if name:
                entries.append((name, int(t.get('count') or 0), '词牌'))
    else:
        for name in poet.get('poemTags') or []:
            name = (name or '').strip()
            if not name:
                continue
            cat = tx.classify(name)
            if cat == '体裁':
                genre_extra.append((name, 0))
                continue
            if name in tx.DROP_TAGS:
                continue
            entries.append((name, None, cat))

    entries = [e for e in entries if e[2] not in tx.DROP_CATEGORIES]
    return entries, genre_extra


def build_groups(entries):
    """内容类先按热度取前 N 个再分组；元数据类全部保留。"""
    def dedupe(items):
        seen = {}
        for name, cnt in items:
            if name not in seen or (cnt or 0) > (seen[name] or 0):
                seen[name] = cnt
        return list(seen.items())

    content = [(n, c) for n, c, cat in entries if cat in tx.CONTENT_CATEGORIES]
    meta = [(n, c, cat) for n, c, cat in entries if cat in tx.META_CATEGORIES]

    content = dedupe(content)
    content.sort(key=lambda x: -(x[1] or 0))
    content = content[:CONTENT_TAG_TOP]

    buckets = collections.defaultdict(list)
    for name, cnt in content:
        buckets[tx.classify(name)].append((name, cnt))
    for name, cnt, cat in meta:
        buckets[cat].append((name, cnt))

    groups = []
    for cat in tx.CATEGORY_ORDER:
        items = dedupe(buckets.get(cat) or [])
        if not items:
            continue
        items.sort(key=lambda x: -(x[1] or 0))
        groups.append({
            'key': cat,
            'tags': [{'name': n, 'count': c} for n, c in items],
        })
    return groups


def main():
    gxhc = json.load(open(GXHC, encoding='utf-8'))
    usable = {n: v for n, v in gxhc.items()
              if v.get('themes') or v.get('genres') or v.get('anthologies') or v.get('cipai')}

    stat = collections.Counter()
    cat_poets = collections.Counter()
    group_sizes = collections.Counter()
    samples = []

    for path in sorted(glob.glob(DETAIL_GLOB)):
        data = json.load(open(path, encoding='utf-8'))
        items = data.values() if isinstance(data, dict) else data
        dirty = False
        for p in items:
            if not isinstance(p, dict) or not p.get('name'):
                continue
            name = p['name']
            gx = usable.get(name) if p.get('genresSource') == 'gxhc' else None
            entries, genre_extra = build_entries(p, gx)
            groups = build_groups(entries)
            new_genres = merge_genres(p.get('genres'), genre_extra)

            if p.get('tagGroups') != groups:
                p['tagGroups'] = groups
                dirty = True
            # 已剔除的选集标签从平铺 poemTags 中一并移除（图谱题材节点同步干净）
            kept = [t for t in (p.get('poemTags') or []) if t not in tx.DROP_ALL]
            if kept != (p.get('poemTags') or []):
                p['poemTags'] = kept
                dirty = True
            # poemTags 其余保持不变：知识图谱的题材节点与跳转解析仍按旧口径，
            # 避免本次分组改动波及图谱结构。
            if new_genres != (p.get('genres') or []):
                p['genres'] = new_genres
                dirty = True

            if groups:
                stat['poets'] += 1
                stat['gxhc' if gx else 'legacy'] += 1
                for g in groups:
                    cat_poets[g['key']] += 1
                    group_sizes[len(g['tags'])] += 1
                if len(samples) < 3:
                    samples.append((name, groups))

        if dirty and not DRY:
            with open(path, 'w', encoding='utf-8') as f:
                json.dump(data, f, ensure_ascii=False, separators=(',', ':'))

    print('处理诗人:', stat['poets'], '| 来自 gxhc:', stat['gxhc'], '| 旧数据:', stat['legacy'])

    # 索引卡片的体裁小标签同步清理（剔除伪体裁并归并乐府）
    idx_path = os.path.join(ROOT, 'public', 'data', 'poets-index.json')
    idx = json.load(open(idx_path, encoding='utf-8'))
    changed_idx = 0
    for x in idx:
        new_g = merge_genres(x.get('genres'), [])
        if new_g != (x.get('genres') or []):
            if not DRY:
                x['genres'] = new_g
            changed_idx += 1
    if not DRY and changed_idx:
        with open(idx_path, 'w', encoding='utf-8') as f:
            json.dump(idx, f, ensure_ascii=False, separators=(',', ':'))
    print('索引体裁清理:', changed_idx)
    print('\n各类别覆盖诗人数:')
    for cat in tx.CATEGORY_ORDER:
        print(f'  {cat}: {cat_poets.get(cat, 0)}')
    print('\n示例:')
    for name, groups in samples:
        print(' ', name)
        for g in groups:
            print('   ', g['key'], '、'.join(t['name'] for t in g['tags']))
    print('\n[dry-run] 未写入' if DRY else '\n已写入诗人详情分片')


if __name__ == '__main__':
    main()
