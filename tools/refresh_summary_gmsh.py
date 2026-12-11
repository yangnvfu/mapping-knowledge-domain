#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把索引 poets-index.json 的 summary 统一换成古墨书(gmsh)生平简介。

背景：
  诗人库列表卡片显示索引 summary，原索引早期由 OpenQTS 生成，
  部分诗人 summary 为空或旧版古文摘要；而详情分片/核查页已有更好的古墨书生平。
  本脚本把所有"古墨书里有生平"的诗人，其 summary 统一替换为古墨书版本，
  让卡片展示与核查页一致（两行截断由前端 CSS 处理，点击查看详情看完整生平）。

匹配：按诗人姓名精确匹配 gmsh 原始详情的 life。
覆盖：无论原 summary 是否为空，只要 gmsh 有 life 就覆盖。

用法：
  python tools/refresh_summary_gmsh.py [--dry-run]
"""
import json
import glob
import os
import sys
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_PATH = os.path.join(ROOT, 'public', 'data', 'poets-index.json')
GMSH_GLOB = os.path.join(ROOT, 'tools', 'gmsh_detail_full_*.json')
GMSH_RETRY = os.path.join(ROOT, 'tools', 'gmsh_detail_retry.json')
DETAIL_GLOB = os.path.join(ROOT, 'public', 'data', 'poets', 'detail-*.json')
DRY_RUN = '--dry-run' in sys.argv

# 卡片两行大约能显示 44~48 个汉字，留足文本让 CSS line-clamp 出省略号
SUMMARY_MAX = 60


def clean_summary(text):
    """压成适合卡片两行显示的摘要：全角转半角、去换行/噪音，截断到 SUMMARY_MAX"""
    if not text:
        return ''
    s = text.replace('\r', ' ').replace('\n', ' ')
    # gmsh 原文含全角数字/连字符（如"７１２－７７０"），仅将数字与连字符转半角，
    # 中文括号/逗号等标点保留，读起来更自然
    trans = str.maketrans(
        '０１２３４５６７８９－',
        '0123456789-'
    )
    s = s.translate(trans)
    s = re.sub(r'\s+', ' ', s).strip()
    s = re.split(r'出处[:：]', s)[0].strip()
    return s[:SUMMARY_MAX]


def main():
    with open(INDEX_PATH, encoding='utf-8') as f:
        idx = json.load(f)

    # 古墨书原始生平（按姓名）
    gmsh_life = {}
    for path in glob.glob(GMSH_GLOB) + [GMSH_RETRY]:
        if not os.path.exists(path):
            continue
        with open(path, encoding='utf-8') as f:
            for p in json.load(f):
                life = (p.get('life') or '').strip()
                if life and p.get('name'):
                    gmsh_life[p['name']] = life

    # 详情分片 bio/gmshLifeRaw 作为 gmsh 未覆盖时的补充来源（bioSource=gmsh 的条目）
    detail_life = {}
    for path in glob.glob(DETAIL_GLOB):
        with open(path, encoding='utf-8') as f:
            d = json.load(f)
        records = d.values() if isinstance(d, dict) else d
        for p in records:
            if not isinstance(p, dict) or not p.get('name'):
                continue
            if p.get('bioSource') == 'gmsh':
                life = (p.get('life') or p.get('gmshLifeRaw') or '').strip()
                if life:
                    detail_life[p['name']] = life

    replaced = 0
    unchanged = 0
    samples = []
    for item in idx:
        name = item.get('name')
        raw = gmsh_life.get(name) or detail_life.get(name)
        if not raw:
            unchanged += 1
            continue
        summary = clean_summary(raw)
        old = (item.get('summary') or '').strip()
        if not DRY_RUN:
            item['summary'] = summary
        replaced += 1
        if len(samples) < 5:
            samples.append((name, old[:24], summary[:24]))

    print('索引诗人数:', len(idx))
    print('gmsh原始有life:', len(gmsh_life))
    print('将替换为古墨书summary:', replaced)
    print('保持原样(无gmsh生平):', unchanged)
    print('\n替换样例:')
    for name, old, new in samples:
        print('  %s: 旧[%s] -> 新[%s]' % (name, old, new))

    if DRY_RUN:
        print('\n[dry-run] 未写文件')
        return

    with open(INDEX_PATH, 'w', encoding='utf-8') as f:
        json.dump(idx, f, ensure_ascii=False, separators=(',', ':'))
    print('\n已写入:', INDEX_PATH)
    print('索引大小: %.0f KB' % (os.path.getsize(INDEX_PATH) / 1024))


if __name__ == '__main__':
    main()
