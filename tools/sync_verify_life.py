#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把详情分片的生平字段同步到核查页 tools/verify_data.js。

核查页 window.POET_VERIFY_DATA 是数据快照，详情分片生平更新后需同步，
才能保证核查页与前端详情弹窗展示一致。

同步字段：bio, bioSource, life, gmshLifeRaw（按 id 精确匹配，只覆盖详情分片有的）。

用法：python tools/sync_verify_life.py [--dry-run]
"""
import json
import glob
import os
import sys
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DETAIL_GLOB = os.path.join(ROOT, 'public', 'data', 'poets', 'detail-*.json')
VERIFY_PATH = os.path.join(ROOT, 'tools', 'verify_data.js')
DRY_RUN = '--dry-run' in sys.argv

FIELDS = ('bio', 'bioSource', 'life', 'gmshLifeRaw', 'majorWorks')


def main():
    # 详情分片
    detail = {}
    for path in glob.glob(DETAIL_GLOB):
        with open(path, encoding='utf-8') as f:
            d = json.load(f)
        records = d if isinstance(d, list) else list(d.values())
        for p in records:
            if isinstance(p, dict) and p.get('id'):
                detail[p['id']] = p

    with open(VERIFY_PATH, encoding='utf-8') as f:
        s = f.read()
    m = re.search(r'(window\.POET_VERIFY_DATA\s*=\s*)(\[.*\])(\s*;?\s*)$', s, re.S)
    if not m:
        raise SystemExit('无法解析 verify_data.js')
    data = json.loads(m.group(2))

    synced = 0
    for item in data:
        pd = detail.get(item.get('id'))
        if not pd:
            continue
        changed = False
        for field in FIELDS:
            if field in pd and pd[field] != item.get(field):
                if not DRY_RUN:
                    item[field] = pd[field]
                changed = True
        if changed:
            synced += 1

    print('核查页诗人数:', len(data))
    print('本次同步字段的诗人:', synced)
    if DRY_RUN:
        print('[dry-run] 未写文件')
        return
    out = m.group(1) + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + m.group(3)
    with open(VERIFY_PATH, 'w', encoding='utf-8') as f:
        f.write(out)
    print('已写入:', VERIFY_PATH)


if __name__ == '__main__':
    main()
