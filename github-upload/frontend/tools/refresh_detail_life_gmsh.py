#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把详情分片里的生平(life)统一换成古墨书(gmsh)版本 —— 针对 gmsh 有生平的诗人。

背景：
  详情分片的 bio/life 早期来自 OpenQTS 或维基百科，bioSource=wikipedia/classical/none。
  古墨书(gmsh.org.cn)抓回了 1621 位诗人的完整生平(tools/gmsh_detail_full_*.json + retry)，
  但只有部分诗人在之前的升级里被写成了 bioSource=gmsh，
  其余(vikipedia 589 + classical 39 + none 10)详情里仍是旧生平。
  这导致：卡片简介已换成古墨书版，但点开详情后「人物生平」还是维基的 —— 不一致。

替换规则（仅对 gmsh 原始有 life 且当前 bioSource != gmsh 的诗人）：
  life         <- gmsh 完整生平（保留分段换行）
  bio          <- gmsh 生平第一段（弹窗顶部短简介）
  bioSource    <- 'gmsh'
  gmshLifeRaw  <- gmsh 原始 life

幂等：已是 gmsh 的跳过；gmsh 无生平的跳过（不误删维基生平）。

用法：
  python tools/refresh_detail_life_gmsh.py [--dry-run]
"""
import json
import glob
import os
import sys
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DETAIL_GLOB = os.path.join(ROOT, 'public', 'data', 'poets', 'detail-*.json')
GMSH_GLOB = os.path.join(ROOT, 'tools', 'gmsh_detail_full_*.json')
GMSH_RETRY = os.path.join(ROOT, 'tools', 'gmsh_detail_retry.json')
DRY_RUN = '--dry-run' in sys.argv


def clean_life(text):
    """清洗 gmsh 生平：全角数字转半角、去出处噪音、压多余空行；保留正常分段"""
    if not text:
        return ''
    s = text.replace('\r\n', '\n').replace('\r', '\n')
    # gmsh 原文含全角数字/连字符（如"７１２－７７０"），仅转数字与连字符
    trans = str.maketrans('０１２３４５６７８９－', '0123456789-')
    s = s.translate(trans)
    # 去"出处:全唐诗"之类尾巴（可能在行尾）
    s = re.sub(r'出处[:：].*$', '', s, flags=re.M)
    # 折叠 3 个以上连续换行到 2 个
    s = re.sub(r'\n{3,}', '\n\n', s)
    return s.strip()


def first_para(life):
    """取生平第一段作为短简介 bio"""
    if not life:
        return ''
    first = life.split('\n')[0].strip()
    return first


def main():
    # gmsh 原始生平（按姓名）
    gmsh_life = {}
    for path in glob.glob(GMSH_GLOB) + [GMSH_RETRY]:
        if not os.path.exists(path):
            continue
        with open(path, encoding='utf-8') as f:
            for p in json.load(f):
                life = clean_life(p.get('life') or '')
                if life and p.get('name'):
                    gmsh_life[p['name']] = life

    replaced = 0
    skipped_gmsh = 0
    skipped_nodata = 0
    samples = []

    for path in glob.glob(DETAIL_GLOB):
        with open(path, encoding='utf-8') as f:
            d = json.load(f)
        records = d if isinstance(d, list) else list(d.values())
        changed = False
        for p in records:
            if not isinstance(p, dict) or not p.get('name'):
                continue
            name = p['name']
            if p.get('bioSource') == 'gmsh':
                skipped_gmsh += 1
                continue  # 已是古墨书，跳过
            if name not in gmsh_life:
                skipped_nodata += 1
                continue  # gmsh 无生平，保留原样
            life = gmsh_life[name]
            old_src = p.get('bioSource', '?')
            if not DRY_RUN:
                p['life'] = life
                p['bio'] = first_para(life)
                p['bioSource'] = 'gmsh'
                p['gmshLifeRaw'] = life
            replaced += 1
            changed = True
            if len(samples) < 6:
                samples.append((name, old_src, len(life), first_para(life)[:40]))
        if changed and not DRY_RUN:
            with open(path, 'w', encoding='utf-8') as f:
                json.dump(d, f, ensure_ascii=False, separators=(',', ':'))

    print('gmsh 原始有生平:', len(gmsh_life))
    print('本次替换生平:', replaced)
    print('跳过(已是gmsh):', skipped_gmsh)
    print('跳过(gmsh无生平):', skipped_nodata)
    print('\n替换样例:')
    for name, old_src, length, bio in samples:
        print('  %-6s [%s] life=%d字 bio=[%s]' % (name, old_src, length, bio))

    if DRY_RUN:
        print('\n[dry-run] 未写文件')
        return
    print('\n完成：详情分片生平已统一为古墨书版')


if __name__ == '__main__':
    main()
