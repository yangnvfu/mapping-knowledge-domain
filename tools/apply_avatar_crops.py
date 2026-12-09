#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
头像裁剪参数表生成 + 劣质图源剔除。

基于裁剪实验（tools/裁剪策略实验.png / 实验2.png）的人工判定，把 48 位头像分三类：
  1. 头/半身特写：不改，前端用默认居中 cover（已验证正常）
  2. 全身立像：配 zoom + focusY，前端用"顶部对齐 + 放大"裁剪把头找回来
  3. 图源不可用（书法题跋/风景照/铜像合影/全身小像）：剔除 avatar，回退首字

执行结果：
  - 生成 src/data/avatar-crop.js（前端 import）
  - 清空 index 与所有详情分片里被剔除诗人的 avatar 字段
  - 删除 public/avatars/<id>.jpg 文件
  - 幂等：重复执行安全

用法：python tools/apply_avatar_crops.py
"""

import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = os.path.join(ROOT, 'public', 'data', 'poets-index.json')
SHARD_DIR = os.path.join(ROOT, 'public', 'data', 'poets')
AVATAR_DIR = os.path.join(ROOT, 'public', 'avatars')
CROP_OUT = os.path.join(ROOT, 'src', 'data', 'avatar-crop.js')

# 全身立像：zoom 放大倍数 + focusY 垂直焦点(0=顶部, 0.5=居中)
# 三元组第三项为水平焦点 focusX(0=左, 0.5=居中)，默认 0.5 可省略
SCALE = {
    '王维': (1.4, 0.30, 0.50), '刘禹锡': (1.5, 0.20, 0.50), '柳宗元': (1.5, 0.20, 0.50),
    '韩愈': (1.5, 0.20, 0.50), '李贺': (1.5, 0.20, 0.50), '张九龄': (1.5, 0.20, 0.50),
    '骆宾王': (1.5, 0.20, 0.50), '杜牧': (1.5, 0.20, 0.50), '温庭筠': (1.5, 0.20, 0.50),
    '刘长卿': (1.5, 0.20, 0.50), '元稹': (1.5, 0.20, 0.50), '王勃': (1.5, 0.20, 0.50),
    '卢照邻': (1.5, 0.20, 0.50), '杨炯': (1.4, 0.40, 0.40),
}

# 图源不可用：书法题跋 + 画中小人 / 风景照 / 铜像合影 / 全身小像
DROP = [
    '白居易', '张籍', '高适', '王昌龄', '陈子昂', '岑参',
    '贺知章', '张继', '白行简', '王之涣',
]


def patch_json(path, drop_ids):
    with open(path, encoding='utf-8') as f:
        rows = json.load(f)
    changed = 0
    for row in rows:
        if row.get('id') in drop_ids and row.get('avatar'):
            row['avatar'] = None
            changed += 1
    if changed:
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(rows, f, ensure_ascii=False, separators=(',', ':'))
    return changed


def main():
    with open(INDEX, encoding='utf-8') as f:
        index = json.load(f)
    by_name = {p['name']: p for p in index}

    # 校验名单都在索引里
    for name in list(SCALE) + DROP:
        if name not in by_name:
            raise SystemExit('索引中未找到: ' + name)

    scale_cfg = {}
    for name, params in SCALE.items():
        zoom, focus_y = params[0], params[1]
        focus_x = params[2] if len(params) > 2 else 0.5
        scale_cfg[by_name[name]['id']] = {'zoom': zoom, 'focusY': focus_y, 'focusX': focus_x}
    drop_ids = {by_name[name]['id'] for name in DROP}

    # 生成前端参数表
    lines = [
        '// 由 tools/apply_avatar_crops.py 生成，请勿手工修改',
        '// zoom: 放大倍数；focusY: 垂直焦点(0=顶部, 0.5=居中)',
        'const AVATAR_CROP = ' + json.dumps(scale_cfg, ensure_ascii=False, indent=2) + '',
        '',
        'export default AVATAR_CROP',
        '',
    ]
    with open(CROP_OUT, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))
    print('参数表: %s (%d 位放大)' % (CROP_OUT, len(scale_cfg)))

    # 剔除 avatar
    idx_changed = patch_json(INDEX, drop_ids)
    shard_changed = 0
    for fn in sorted(os.listdir(SHARD_DIR)):
        if fn.startswith('detail-') and fn.endswith('.json'):
            shard_changed += patch_json(os.path.join(SHARD_DIR, fn), drop_ids)

    deleted = 0
    for pid in drop_ids:
        # 兼容 jpg/png/webp
        for ext in ('jpg', 'png', 'jpeg', 'webp'):
            p = os.path.join(AVATAR_DIR, '%s.%s' % (pid, ext))
            if os.path.exists(p):
                os.remove(p)
                deleted += 1

    print('剔除 %d 位: %s' % (len(DROP), '、'.join(DROP)))
    print('索引改动 %d 条, 分片改动 %d 条, 删除文件 %d 个' % (idx_changed, shard_changed, deleted))


if __name__ == '__main__':
    main()
