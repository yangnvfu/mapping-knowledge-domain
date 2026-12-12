#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把详情分片里的诗人简介回填到 poets-index.json 的 summary 字段。

背景：
  诗人库列表卡片显示索引的 summary 字段（PoetLibrary.vue 里 poet.summary）。
  原索引由 build_dataset.py 从 OpenQTS 生成时，811 位诗人因 OpenQTS 无传记而 summary 为空。
  后续从古墨书(gmsh)补充了生平到详情分片(bio/life)，但索引 summary 从未回填，
  导致这些诗人在列表卡片里显示"暂无简介"，尽管详情弹窗/核查页有完整生平。

回填优先级：
  1) 详情 bio（短版，通常是人物生平的第一段）
  2) 详情 life 的前 48 字（保底截取）
  只回填 summary 为空的条目，不覆盖已有内容。

用法：
  python tools/backfill_summary.py [--dry-run]
"""
import json
import glob
import os
import sys
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_PATH = os.path.join(ROOT, 'public', 'data', 'poets-index.json')
DETAIL_GLOB = os.path.join(ROOT, 'public', 'data', 'poets', 'detail-*.json')
GMSH_GLOB = os.path.join(ROOT, 'tools', 'gmsh_detail_full_*.json')
GMSH_RETRY = os.path.join(ROOT, 'tools', 'gmsh_detail_retry.json')
DRY_RUN = '--dry-run' in sys.argv

SUMMARY_MAX = 48  # 与 build_dataset.py 的 short_bio[:48] 保持一致


def clean_summary(text):
    """把多行/带噪音的文本压成适合卡片单行摘要的形式"""
    if not text:
        return ''
    s = text.replace('\r', ' ').replace('\n', ' ')
    s = re.sub(r'\s+', ' ', s).strip()
    # 去掉"出处:全唐诗"之类尾巴
    s = re.split(r'出处[:：]', s)[0].strip()
    return s[:SUMMARY_MAX]


def main():
    with open(INDEX_PATH, encoding='utf-8') as f:
        idx = json.load(f)

    # 汇总详情分片
    detail = {}
    for path in glob.glob(DETAIL_GLOB):
        with open(path, encoding='utf-8') as f:
            d = json.load(f)
        records = d.values() if isinstance(d, dict) else d
        for p in records:
            if isinstance(p, dict) and p.get('id'):
                detail[p['id']] = p

    # 汇总古墨书原始详情：少量诗人详情分片被清洗过滤掉生平，但原始数据里有
    gmsh_life = {}
    for path in glob.glob(GMSH_GLOB) + [GMSH_RETRY]:
        if not os.path.exists(path):
            continue
        with open(path, encoding='utf-8') as f:
            for p in json.load(f):
                life = (p.get('life') or '').strip()
                if life and p.get('name'):
                    gmsh_life[p['name']] = life

    filled = 0
    filled_gmsh = 0
    still_empty = []
    for item in idx:
        if (item.get('summary') or '').strip():
            continue  # 已有摘要，跳过
        pd = detail.get(item['id'], {})
        raw = (pd.get('bio') or '').strip() or (pd.get('life') or '').strip()
        summary = clean_summary(raw)
        if summary:
            if not DRY_RUN:
                item['summary'] = summary
            filled += 1
        elif item.get('name') in gmsh_life:
            # 详情分片无生平，回退到古墨书原始数据
            summary = clean_summary(gmsh_life[item['name']])
            if summary:
                if not DRY_RUN:
                    item['summary'] = summary
                filled_gmsh += 1
        else:
            still_empty.append(item.get('name'))

    print('索引诗人数:', len(idx))
    print('本次回填 summary(详情分片):', filled)
    print('本次回填 summary(gmsh原始补漏):', filled_gmsh)
    print('回填后仍为空(无生平数据):', len(still_empty))
    print('样例:', still_empty[:12])

    if DRY_RUN:
        print('\n[dry-run] 未写文件')
        return

    with open(INDEX_PATH, 'w', encoding='utf-8') as f:
        json.dump(idx, f, ensure_ascii=False, separators=(',', ':'))
    size = os.path.getsize(INDEX_PATH) / 1024
    print('\n已写入:', INDEX_PATH)
    print('索引大小: %.0f KB' % size)


if __name__ == '__main__':
    main()
