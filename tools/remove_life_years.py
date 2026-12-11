# -*- coding: utf-8 -*-
"""
删除古墨书人物简介开头的生卒年标注。

背景：生卒年已在小卡上方、详情弹窗头部以元信息形式展示（birth/death），
简介开头再写一遍（如「白居易（772—846），唐代诗人…」）属于重复。

策略：只删「简介开头、紧跟名字」的生卒括号，正文里的地名注释
（今山东泰安）、别名注释（一作文饶）等一律保留。

处理字段（仅 bioSource == 'gmsh' 的诗人）：
- detail-*.json 的 life（详情弹窗「人物简介」）
- detail-*.json 的 bio（短简介，保持一致）
- poets-index.json 的 summary（小卡两行，从删后的 life 重新截取）
- verify_data.js 由 sync_verify_life.py 同步，无需在此处理

gmshLifeRaw 保留古墨书原文，不动。

用法：
    python tools/remove_life_years.py --dry-run   # 预演
    python tools/remove_life_years.py             # 执行
"""

import argparse
import glob
import json
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INDEX_PATH = ROOT / 'public' / 'data' / 'poets-index.json'
DETAIL_GLOB = str(ROOT / 'public' / 'data' / 'poets' / 'detail-*.json')
SUMMARY_MAX = 60

# 简介开头：名字(<=15字,不含空格/标点/括号) + 可选标点 + 生卒括号 + 可选标点
_YEAR_PAREN_RE = re.compile(
    r'^(?P<head>[^（(\[\]，,。：:；;\s]{1,15})'
    r'(?P<p1>[，,：:]?\s*)'
    r'(?P<paren>[（(\[](?P<inner>[^）)\]]{1,60})[）)\]])'
    r'(?P<p2>[，,：:]?\s*)'
)
# 括号内必须是生卒年特征，避免误删「一名某某」等括号
_YEAR_FEAT_RE = re.compile(r'\d|公元|世纪|生卒年|不详|不祥|[?？]|年前后|在世|年至|前后')


def strip_leading_year(text):
    """删除开头的生卒括号，返回 (新文本, 是否改动)。保留名字与合适标点。"""
    if not text:
        return text, False
    m = _YEAR_PAREN_RE.match(text)
    if not m or not _YEAR_FEAT_RE.search(m.group('inner')):
        return text, False
    tail = text[m.end():]
    sep = m.group('p2')
    if not sep or not sep.strip():
        sep = '' if (tail and tail[0] in '，,。：:；;') else '，'
    return m.group('head') + sep + tail, True


def make_summary(life):
    """从删后的 life 生成小卡两行摘要（与 refresh_summary_gmsh 口径一致）。"""
    if not life:
        return ''
    s = life.replace('\r', ' ').replace('\n', ' ')
    s = re.sub(r'\s+', ' ', s).strip()
    s = re.split(r'出处[:：]', s)[0].strip()
    return s[:SUMMARY_MAX]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--dry-run', action='store_true')
    args = ap.parse_args()
    dry = args.dry_run

    # 一次性读入全部详情分片到内存，life/bio 处理与 summary 生成共用同一份数据
    detail_files = sorted(glob.glob(DETAIL_GLOB))
    loaded = []          # [(path, data)]
    detail_by_name = {}  # name -> poet dict（仅 gmsh）
    for path in detail_files:
        with open(path, encoding='utf-8') as f:
            data = json.load(f)
        loaded.append((path, data))
        items = list(data.values()) if isinstance(data, dict) else data
        for p in items:
            if isinstance(p, dict) and p.get('name') and p.get('bioSource') == 'gmsh':
                detail_by_name[p['name']] = p

    life_changed = 0
    bio_changed = 0
    samples = []
    for path, data in loaded:
        items = list(data.values()) if isinstance(data, dict) else data
        for p in items:
            if not isinstance(p, dict) or p.get('bioSource') != 'gmsh':
                continue
            name = p.get('name', '')
            life = p.get('life') or ''
            new_life, ch = strip_leading_year(life)
            if ch:
                life_changed += 1
                p['life'] = new_life
                if len(samples) < 20:
                    samples.append((name, life.split('\n')[0][:44], new_life.split('\n')[0][:44]))
            bio = p.get('bio') or ''
            new_bio, ch2 = strip_leading_year(bio)
            if ch2:
                bio_changed += 1
                p['bio'] = new_bio

    # 索引 summary：仅 gmsh 诗人，从删后的 life 重新生成
    with open(INDEX_PATH, encoding='utf-8') as f:
        idx = json.load(f)
    summary_changed = 0
    for x in idx:
        p = detail_by_name.get(x.get('name'))
        if not p:
            continue
        new_summary = make_summary(p.get('life') or '')
        old = x.get('summary') or ''
        if new_summary and new_summary != old:
            summary_changed += 1
            if not dry:
                x['summary'] = new_summary

    print('=== 删除生卒年 dry-run ===' if dry else '=== 删除生卒年 执行 ===')
    print('详情 life 改动:', life_changed)
    print('详情 bio 改动:', bio_changed)
    print('索引 summary 改动:', summary_changed)
    print()
    print('=== 样例(前 -> 后) ===')
    for name, before, after in samples:
        print(f'  {name}: 「{before}」 -> 「{after}」')
    if not dry:
        for path, data in loaded:
            with open(path, 'w', encoding='utf-8') as f:
                json.dump(data, f, ensure_ascii=False)
        with open(INDEX_PATH, 'w', encoding='utf-8') as f:
            json.dump(idx, f, ensure_ascii=False, separators=(',', ':'))
        print()
        print('已写入详情分片与索引。请运行 sync_verify_life.py 同步核查页。')


if __name__ == '__main__':
    main()
