#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
修复详情分片里被"代表作标题清洗 bug"污染的 majorWorks（保守定点修复）。

历史 bug（tools/build_dataset.py 旧版 clean_work_title）：
  1) 结尾数字序号误删："问刘十九" -> "问刘"（无空格的正文数字被当序号删）
  2) 超长标题硬截断：>18 字截前 18 字，变成半句话
     "自河南经乱...弟妹" -> "自河南经乱关内阻饥兄弟离散各在一处因"

修复策略（最小改动，不动生平/体裁等其它字段）：
  a) 删除 majorWorks 中长度 > 18 的截断半句（无法还原，宁缺勿滥）
  b) 数字误删的残名：若该诗人唐诗三百首有正确标题，用新规则标题替换整组
  c) 删完后为空者：用新 famous 短标题补足；仍为空则留空（不再显示半句）

用法：python tools/fix_major_works.py [--dry-run]
"""
import json
import glob
import os
import sys
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_SRC = os.path.dirname(ROOT)
TANG300 = os.path.join(DATA_SRC, '_data_probe', 'tang300.json')
TS_CHARS = os.path.join(DATA_SRC, '_data_probe', 'TSCharacters.txt')
DETAIL_GLOB = os.path.join(ROOT, 'public', 'data', 'poets', 'detail-*.json')
DRY_RUN = '--dry-run' in sys.argv
MAX_TITLE = 18

YUEFU = ['鼓吹曲辞', '横吹曲辞', '杂曲歌辞', '相和歌辞', '琴曲歌辞',
         '舞曲歌辞', '杂歌谣辞', '近代曲辞', '郊庙歌辞', '燕射歌辞']


def load_t2s():
    mp = {}
    if os.path.exists(TS_CHARS):
        for line in open(TS_CHARS, encoding='utf-8'):
            parts = line.strip().split('\t')
            if len(parts) >= 2:
                # 多候选时取第一个（与 build_dataset.py 的 T2S 一致）
                mp[parts[0]] = parts[1].split(' ')[0]
    return lambda s: ''.join(mp.get(c, c) for c in (s or ''))


def clean_work_title(title):
    """与 build_dataset.py 修正版一致"""
    t = (title or '').strip()
    for pre in YUEFU:
        if t.startswith(pre):
            t = t[len(pre):].strip()
            break
    t = re.sub(r'\s+[一二三四五六七八九十]+$', '', t)
    t = re.sub(r'(?:[词曲]|首|阕|章)\s*[一二三四五六七八九十]+$', '', t)
    t = re.sub(r'[词曲]?[一二三四五六七八九十]+首$', '', t)
    if len(t) > MAX_TITLE:
        return ''
    return t.strip()


def main():
    t2s = load_t2s()
    famous = {}
    for item in json.load(open(TANG300, encoding='utf-8')):
        a = t2s(item.get('author', ''))
        t = clean_work_title(t2s(item.get('title', '')))
        if a and t:
            famous.setdefault(a, []).append(t)

    changed_poets = 0
    changed_files = 0
    samples = []

    for path in glob.glob(DETAIL_GLOB):
        d = json.load(open(path, encoding='utf-8'))
        records = d if isinstance(d, list) else list(d.values())
        file_changed = False
        for p in records:
            if not isinstance(p, dict) or not p.get('name'):
                continue
            cur = p.get('majorWorks') or []
            if not cur:
                continue
            name = p['name']

            # a) 过滤被截断的半句：
            #    - 长度 > 18（旧逻辑会截到 18，这里是遗漏的超长残留）
            #    - 长度 == 18 且无任何标点（旧逻辑 t[:18] 硬截的典型特征：无标点半句）
            def is_truncated(w):
                if len(w) > MAX_TITLE:
                    return True
                if len(w) == MAX_TITLE and not re.search(r'[，。：、（）,·\s]', w):
                    return True
                return False
            new = [w for w in cur if not is_truncated(w)]

            # b) 若该诗人在 famous 里，用正确唐诗三百首标题作为权威代表作
            #    （覆盖数字误删问题，并保证顺序/标题正确）
            good = famous.get(name, [])
            if good:
                # 用 famous 的权威标题；保留 cur 中既不在 famous、也不是其"残名前缀"的短标题
                seen, merged = set(), []
                for t in good:
                    if t not in seen:
                        seen.add(t); merged.append(t)
                for t in new:
                    if t in seen:
                        continue
                    # 残名识别：t 是某 famous 标题的前缀（如"问刘"是"问刘十九"前缀），
                    # 或某 famous 标题是 t 的前缀 —— 都视为数字误删残缺，丢弃
                    if any(t.startswith(g) or g.startswith(t) for g in good):
                        continue
                    seen.add(t); merged.append(t)
                new = merged[:8]

            if new != cur:
                if not DRY_RUN:
                    p['majorWorks'] = new
                file_changed = True
                changed_poets += 1
                if len(samples) < 10:
                    samples.append((name, cur[:5], new[:5]))
        if file_changed and not DRY_RUN:
            with open(path, 'w', encoding='utf-8') as f:
                json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
            changed_files += 1

    print('唐诗三百首诗人:', len(famous))
    print('修复 majorWorks 的诗人:', changed_poets)
    print('改动的分片文件:', changed_files)
    print('\n样例:')
    for name, old, new in samples:
        print('  %s:\n    旧 %s\n    新 %s' % (name, old, new))
    if DRY_RUN:
        print('\n[dry-run] 未写文件')


if __name__ == '__main__':
    main()
