# -*- coding: utf-8 -*-
"""
为诗词库全量生成逐字拼音，供前端诗句注音展示。

数据来源：正文分片 poems/poems_<k>.json（{id: content}）。
生成方式：pypinyin 整句模式 + 三层多音字修正（不做单字全局替换，避免误伤）：
  ① 短语词典 PHRASES：固定搭配精确匹配（一骑红尘→jì、万重山→chóng 等）
  ② 语境规则 CONTEXT_RULES：正则按相邻字判断（长/曲/尽/间 等随语境变音的字）
  ③ 专名词库 NAMES：专有读音补录（阿房宫→ēpáng 等，pypinyin 已对的不重复）

读音标准：现行统编教材注音（斜 xié、骑 qí、衰 shuāi、教 jiào），与中小学教材一致。

产物：
  frontend/public/data/pinyin/py_<k>.json   {id: [{zi,py}, ...]}（k = id 首字符，16 片）
  tools/pinyin_report.json                  生成报告

用法：python tools/build_pinyin.py
"""
import os, re, json, glob, collections
from pypinyin import pinyin, Style, load_phrases_dict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'frontend', 'public', 'data')
POEMS = os.path.join(DATA, 'poems')
OUT_DIR = os.path.join(DATA, 'pinyin')
REPORT = os.path.join(ROOT, 'tools', 'pinyin_report.json')

# ---------- ① 短语词典：固定搭配精确修正 ----------
# 值写成逐字拼音数组；pypinyin 会对整个词串按给定读音输出
PHRASES = {
    # 分歧字（现行统编教材注音：斜xié/骑qí/衰shuāi/教jiào）
    '一骑': [['yī'], ['qí']],
    '一骑红尘': [['yī'], ['qí'], ['hóng'], ['chén']],
    '鬓毛衰': [['bìn'], ['máo'], ['shuāi']],
    '一日还': [['yī'], ['rì'], ['huán']],
    '不教': [['bù'], ['jiào']],
    '莫教': [['mò'], ['jiào']],
    '肯教': [['kěn'], ['jiào']],
    '休教': [['xiū'], ['jiào']],
    # 无争议固定搭配
    '万重山': [['wàn'], ['chóng'], ['shān']],
    '千重': [['qiān'], ['chóng']],
    '几重': [['jǐ'], ['chóng']],
    '一行白鹭': [['yī'], ['háng'], ['bái'], ['lù']],
    '一行雁': [['yī'], ['háng'], ['yàn']],
    '朝辞': [['zhāo'], ['cí']],
    '朝发': [['zhāo'], ['fā']],
    '朝来': [['zhāo'], ['lái']],
    # 专名
    '阿房': [['ē'], ['páng']],
    '阿房宫': [['ē'], ['páng'], ['gōng']],
    '飞将': [['fēi'], ['jiàng']],
}

# ---------- ② 语境规则：按相邻字判断单字读音 ----------
# 每条：(正则, 捕获组序号-> township，命中的字在原文中的绝对位置由 match.start 推得)
# 这里用"字符位置 -> 读音"的覆盖表，在整句生成后按位置覆盖。
def context_overrides(text):
    """返回 {位置: 修正读音}，位置为 text 中的字符下标。"""
    ov = {}
    # 斜：现行统编教材统一读 xié（不再区分句尾旧读 xiá），保持 pypinyin 默认即可
    # 长：与"长短/长度/长江/长河"等义（形容空间/时间绵长）读 cháng；
    #     动词"生长/增长/长辈"读 zhǎng。默认 pypinyin 整句多判 zhǎng，需按语境修。
    for m in re.finditer(r'长', text):
        i = m.start()
        prev = text[i-1] if i > 0 else ''
        nxt = text[i+1] if i+1 < len(text) else ''
        # 明显"生长/成长/壮长/长成"
        if (prev in ('生', '成', '长', '壮') and nxt in ('', '成', '大')):
            ov[i] = 'zhǎng'
        else:
            ov[i] = 'cháng'
    # 还：返回义 huán（已由短语覆盖常见）；副词"仍然"义 hái 保持默认
    # 重：重复/层叠 chóng 已由短语覆盖；"重视/沉重"zhòng 保持默认
    # 曲：歌曲/曲调 qǔ；弯曲 qū（默认多为 qū）
    for m in re.finditer(r'曲(?=[子调谱终]|[，。])', text):
        ov[m.start()] = 'qǔ'
    # 尽：尽头/终了 jìn；尽量/尽管 jǐn
    for m in re.finditer(r'尽', text):
        i = m.start()
        nxt = text[i+1] if i+1 < len(text) else ''
        if nxt in ('管', '量', '快', '早', '让', '教'):
            ov[i] = 'jǐn'
        else:
            ov[i] = 'jìn'
    # 间：中间 jiān；间隔/间隙 jiàn
    for m in re.finditer(r'间', text):
        i = m.start()
        if text[i-1:i] in ('间',) or text[i+1:i+2] in ('隔', '隙', '或'):
            ov[i] = 'jiàn'
        else:
            ov[i] = 'jiān'
    return ov

# ---------- ③ 专名词库 ----------
NAMES = {
    '可汗': [['kè'], ['hán']],
    '单于': [['chán'], ['yú']],
    '吐蕃': [['tǔ'], ['bō']],
    '龟兹': [['qiū'], ['cí']],
    '月氏': [['yuè'], ['zhī']],
    '将进酒': [['qiāng'], ['jìn'], ['jiǔ']],
    '燕山': [['yān'], ['shān']],
}

# 合并进 pypinyin 短语词典（NAMES + PHRASES）
_ALL_PHRASES = dict(NAMES)
_ALL_PHRASES.update(PHRASES)
load_phrases_dict(_ALL_PHRASES)


def build_line_pinyin(text):
    """把一句诗转成 [{zi,py},...]，含多音字修正。

    注意：pypinyin 对整段文本会把"标点+换行"合并成单个 token，直接 zip 会错位。
    这里改为：只对连续中文段调用整句拼音（保留词组消歧），标点/换行等非中文
    字符一律 py=''，再按绝对位置套用语境规则，保证逐字对齐。
    """
    out = [None] * len(text)
    # 1) 连续中文段：整句拼音（保留词组级多音字消歧）
    for m in re.finditer(r'[\u4e00-\u9fff]+', text):
        seg = m.group()
        res = pinyin(seg, style=Style.TONE, heteronym=False)
        for j, (ch, p) in enumerate(zip(seg, res)):
            out[m.start() + j] = {'zi': ch, 'py': (p[0] if p else '')}
    # 2) 非中文（标点、换行、空白）py 置空，避免错位
    for i, ch in enumerate(text):
        if out[i] is None:
            out[i] = {'zi': ch, 'py': ''}
    # 3) 语境规则按绝对位置覆盖
    ov = context_overrides(text)
    for i, py in ov.items():
        if 0 <= i < len(out) and out[i]['zi'] in '斜长曲尽间':
            out[i]['py'] = py
    return out


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    shards = sorted(glob.glob(os.path.join(POEMS, 'poems_*.json')))
    total = 0
    by_k = collections.Counter()
    for f in shards:
        k = os.path.basename(f)[6:-5]  # poems_<k>.json
        contents = json.load(open(f, encoding='utf-8'))
        out = {}
        for pid, content in contents.items():
            out[pid] = build_line_pinyin(content)
            total += 1
        by_k[k] = len(out)
        dst = os.path.join(OUT_DIR, f'py_{k}.json')
        json.dump(out, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

    report = {
        'total': total,
        'shards': dict(sorted(by_k.items())),
        'pinyin_dict': {
            'phrases': {k: ''.join(v[0] for v in vs) for k, vs in PHRASES.items()},
            'names': {k: ''.join(v[0] for v in vs) for k, vs in NAMES.items()},
            'context_chars': ['斜', '长', '曲', '尽', '间'],
            'standard': '现行统编教材注音（斜xié/骑qí/衰shuāi/教jiào）',
        },
        'total_bytes': sum(os.path.getsize(p) for p in glob.glob(os.path.join(OUT_DIR, 'py_*.json'))),
    }
    json.dump(report, open(REPORT, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

    print(f'生成拼音 {total} 首，分片 {len(by_k)} 个')
    print(f'总大小 {report["total_bytes"]/1024/1024:.1f} MB')
    print('目录:', OUT_DIR)


if __name__ == '__main__':
    main()
