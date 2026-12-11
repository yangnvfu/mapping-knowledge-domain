# -*- coding: utf-8 -*-
"""
唐代诗人数据集构建脚本（OpenQTS + 唐诗三百首 + Wikidata 融合）

数据来源
--------
- OpenQTS (rbnyng/OpenQTS, CC BY-SA 4.0): 全唐诗 48300 首、2602 位作者，
  作者元数据已融合 Wikidata（生卒年、籍贯、画像、外部 ID、白话/文言传记）
- 唐诗三百首 (chinese-poetry, MIT): 366 首经典选本，用作「代表作」权威来源
- OpenCC TSCharacters (Apache-2.0): 繁体→简体字表

输出（public/data/）
-------------------
- poets-index.json        全量索引（简体 + 繁体别名），供前端本地搜索
- poets/detail-XX.json    详情分片，每位诗人完整资料 + 代表作
- shard-map.json          id → 分片文件名 映射
- poems.json              作品库（按作者聚合，简体）

用法
----
    python tools/build_dataset.py --src <数据目录>

数据目录需含 authors.json / all_poems.json（OpenQTS output）与 tang300.json。
"""

import json
import re
import argparse
from pathlib import Path
from collections import defaultdict

TIER1_MIN_POEMS = 20
SHARD_SIZE = 50
NAME_NOISE = {'Unknown', '無名氏', '无名氏', '佚名', ''}

POET_TITLES = {
    '李白': '诗仙', '杜甫': '诗圣', '王维': '诗佛', '白居易': '诗魔',
    '李贺': '诗鬼', '刘禹锡': '诗豪', '孟浩然': '山水田园诗人',
    '王昌龄': '七绝圣手', '李商隐': '无题诗人', '杜牧': '小杜',
    '孟郊': '诗囚', '贾岛': '诗奴', '陈子昂': '唐之诗祖',
    '温庭筠': '花间鼻祖', '韦应物': '五言长城', '刘长卿': '五言长城',
    '王勃': '初唐四杰', '骆宾王': '初唐四杰', '卢照邻': '初唐四杰',
    '杨炯': '初唐四杰', '贺知章': '四明狂客', '张若虚': '孤篇盖全唐',
}


# ---------------------------------------------------------------- 繁简转换
class T2S:
    """基于 OpenCC 字典的字符级繁→简转换（取首选字）"""

    def __init__(self, path):
        self.map = {}
        p = Path(path)
        if not p.exists():
            return
        for line in p.read_text(encoding='utf-8').splitlines():
            if not line or line.startswith('#'):
                continue
            parts = line.split('\t')
            if len(parts) >= 2:
                # 多候选时取第一个
                self.map[parts[0]] = parts[1].split(' ')[0]

    def __call__(self, text):
        if not text:
            return ''
        return ''.join(self.map.get(ch, ch) for ch in text)


# 乐府乐章前缀，代表作展示时应剥离
YUEfu_PREFIX = ['鼓吹曲辞', '横吹曲辞', '杂曲歌辞', '相和歌辞', '琴曲歌辞',
                '舞曲歌辞', '杂歌谣辞', '近代曲辞', '郊庙歌辞', '燕射歌辞']

# 常见籍贯英文 → 中文（OpenQTS 的 birth_place 来自 Wikidata，多为英文）
PLACE_CN = {
    # 唐代常见地名
    'Suyab': '碎叶', 'Gongyi': '巩县', 'Chengdu': '成都',
    'Chang’an': '长安', "Chang'an": '长安', 'Chang\'an District': '长安区',
    'Changan': '长安', 'Luoyang': '洛阳', 'Taiyuan': '太原', 'Xiangyang': '襄阳',
    'Meishan': '眉山', 'Jiangzhou': '江州', 'Hangzhou': '杭州', 'Suzhou': '苏州',
    'Yangzhou': '扬州', 'Kaifeng': '开封', 'Xingyang': '荥阳', 'Hedong': '河东',
    'Jingzhou': '荆州', 'Yuezhou': '越州', 'Runzhou': '润州', 'Zizhou': '梓州',
    'Mianzhou': '绵州', 'Huzhou': '湖州', 'Muzhou': '睦州', 'Luzhou': '泸州',
    # 拼音地名（Wikidata 英文名）
    'Yongji': '永济', "Xi'an": '西安', 'Henan': '河南', 'Hebei': '河北',
    'Shaanxi': '陕西', 'Shandong': '山东', 'Guangdong': '广东',
    'Qingyang Xian': '庆阳县', 'Wuxing District': '吴兴区', 'Guilin': '桂林',
    'Tianmen': '天门', 'Hejin': '河津', 'Xinye County': '新野县',
    'Lantian County': '蓝田县', 'Yanjing': '燕京', 'Nanjing': '南京',
    'Guangyuan': '广元', 'Lincheng County': '临城县', 'Julu County': '巨鹿县',
    'Julu Commandery': '巨鹿郡', 'Shanzhou District': '陕州区', 'Huayin': '华阴',
    'Jinyun County': '缙云县', 'Yangqu County': '阳曲县', 'Heze': '菏泽',
    'Putian Xian': '莆田县', 'Hang Prefecture': '杭州', 'Jiangling County': '江陵县',
    'Jintan District': '金坛区', 'Shehong City': '射洪市', 'Zhao County': '赵县',
    'Jiyuan': '济源', 'Yaozhou District': '耀州区', 'Zhengzhou': '郑州',
    'Jiang County': '绛县', 'Tianshui': '天水', 'Wugong County': '武功县',
    'Yuyao City': '余姚市', 'Xinzheng': '新郑', 'Jiaxing': '嘉兴',
    'Weishan Township, Ningxiang County': '宁乡县维山乡', 'Lanxi': '兰溪',
    'Gusu District': '姑苏区', 'Yuhang District': '余杭区', 'Meng Prefecture': '孟州',
    'Deqing County': '德清县', 'Xingtai': '邢台', 'Qi County': '祁县',
    'Yiyang County': '益阳县', 'Jing County': '泾县', 'Yamato Province': '大和国',
    'Hengshui': '衡水', 'Xuzhou': '徐州', 'Huazhou District': '华州区', 'Baoji': '宝鸡',
    'Chiping District': '茌平区', 'Changsha': '长沙', 'Qinshui County': '沁水县',
    'Fengxiang District': '凤翔区', 'Gushi County': '固始县',
    # 非籍贯的无效值：置空
    'Tang dynasty': '', 'Daming Palace': '', "People's Republic of China": '',
}


def clean_work_title(title):
    """去掉乐章前缀与序号，保留主标题；超长标题返回空串（由调用方过滤，不截断成半句）"""
    t = (title or '').strip()
    for pre in YUEfu_PREFIX:
        if t.startswith(pre):
            t = t[len(pre):].strip()
            break
    # 删结尾序号：仅当数字前有空格（如"出塞 一"）或含"X首/阕/章"标记（如"新嫁娘词三首 三"）。
    # 注意：不能误删"问刘十九""十九"这类诗名自带的数字（无空格、无"首"字）。
    t = re.sub(r'\s+[一二三四五六七八九十]+$', '', t)          # 空格 + 纯数字序号
    t = re.sub(r'(?:[词曲]|首|阕|章)\s*[一二三四五六七八九十]+$', '', t)  # X首/词/曲 + 数字
    t = re.sub(r'[词曲]?[一二三四五六七八九十]+首$', '', t)      # "清平调词三首" / "无题二首"
    # 超长标题（>18字）多为完整诗题/诗序，截断会变成半句话，直接返回空串让调用方跳过
    if len(t) > 18:
        return ''
    return t.strip()


def clean_name(name):
    if not name:
        return None
    n = name.strip()
    if n in NAME_NOISE:
        return None
    if n.endswith('著') and len(n) > 1:
        n = n[:-1]
    n = re.sub(r'[0-9]+$', '', n)
    n = re.sub(r'^([\u4e00-\u9fa5]+)[a-z][0-9]*$', r'\1', n)
    return n.strip() or None


def pick_bio(rec):
    bios = rec.get('biographies') or []
    for b in bios:
        if b.get('source') == 'wikipedia' and b.get('text'):
            return b['text'], 'wikipedia'
    for b in bios:
        if b.get('text'):
            return b['text'], 'classical'
    return '', 'none'


def split_bio(text, is_wiki):
    text = (text or '').strip()
    if not text:
        return '', ''
    if is_wiki:
        parts = re.split(r'(?<=[。！？])', text, maxsplit=1)
        if len(parts) == 2 and len(parts[0]) >= 10:
            return parts[0].strip(), text.strip()
        return text[:60], text
    return text[:40], text


# 生卒标注括号：名字后紧跟（...年...），括号内为生卒信息
_YEAR_LABEL_RE = re.compile(r'^([^（(]{0,12})[（(]([^）)]{1,60})[）)]')


def _year_str(v):
    """把整数年份规范化为 'YYYY年'，非法值返回 None"""
    try:
        iv = int(v)
        return f'{iv}年' if 100 <= iv <= 2100 else None
    except (TypeError, ValueError):
        return None


def normalize_life_years(text, birth, death):
    """统一人物生平开头的生卒标注，优先用结构化 birth/death。

    维基百科原文标注格式混乱（?—? / 9世纪—895年 / 698年？—755年？ / 772年2月28日—846年9月8日），
    且常与结构化字段矛盾。此处以结构化字段为准重写为统一的 'XXXX年—XXXX年'；
    结构化缺失时才从原文按左/右两段提取年份，未知一侧统一用全角 '？'。
    """
    if not text:
        return text
    m = _YEAR_LABEL_RE.match(text)
    if not m:
        return text
    inner = m.group(2)
    # 只处理生卒标注括号（含年份/世纪/问号），避免误伤「一名某某」等括号
    if not re.search(r'\d{3,4}年|世纪|[?？]', inner):
        return text

    prefix, rest = m.group(1), text[m.end():]
    bs, ds = _year_str(birth), _year_str(death)

    # 结构化缺失时，从原文左右两段兜底提取
    if not bs or not ds:
        segments = re.split(r'[—–\-~～]', inner)
        if not bs and segments:
            mm = re.search(r'(\d{3,4})年', segments[0])
            if mm:
                bs = mm.group(1) + '年'
        if not ds and len(segments) >= 2:
            mm = re.search(r'(\d{3,4})年', segments[-1])
            if mm:
                ds = mm.group(1) + '年'
        # 只有一个年份且两侧都空时，视作生年
        if not bs and not ds and len(segments) == 1:
            mm = re.search(r'(\d{3,4})年', inner)
            if mm:
                bs = mm.group(1) + '年'

    if bs and ds:
        label = f'{bs}—{ds}'
    elif bs:
        label = f'{bs}—？'
    elif ds:
        label = f'？—{ds}'
    else:
        label = '生卒年不详'

    return f'{prefix}（{label}）{rest}'


def build():
    ap = argparse.ArgumentParser()
    ap.add_argument('--src', required=True)
    ap.add_argument('--out', default='public/data')
    args = ap.parse_args()

    src = Path(args.src)
    out = Path(args.out)
    t2s = T2S(src / 'TSCharacters.txt')

    authors = json.loads((src / 'authors.json').read_text(encoding='utf-8'))
    poems = json.loads((src / 'all_poems.json').read_text(encoding='utf-8'))
    tang300 = json.loads((src / 'tang300.json').read_text(encoding='utf-8'))

    # ---- 1. 唐诗三百首：作者 -> 名篇标题（简体）----
    famous = defaultdict(list)          # 简体作者名 -> [简体标题]
    for item in tang300:
        a = t2s(item.get('author', ''))
        t = t2s(item.get('title', ''))
        if a and t:
            famous[a].append(t)

    # ---- 2. 作品按清洗后作者聚合（保留繁体原名作别名）----
    by_author = defaultdict(list)
    raw_alias = defaultdict(set)        # 简体名 -> {繁体原名}
    for p in poems:
        rawa = (p.get('author') or {}).get('canonical') or ''
        key = clean_name(rawa)
        if not key:
            continue
        simp = t2s(key)
        raw_alias[simp].add(key)
        by_author[simp].append(p)

    # ---- 3. 作者元数据归并 ----
    merged = {}
    for raw, rec in authors.items():
        key = clean_name(raw)
        if not key:
            continue
        simp = t2s(key)
        old = merged.get(simp)
        if not old or len(rec) > len(old):
            merged[simp] = rec

    # ---- 4. 组装 ----
    index = []
    details = {}
    poem_bank = {}

    for name, rec in merged.items():
        works = by_author.get(name, [])
        works.sort(key=lambda p: p.get('volume', 0))

        bio_text, bio_kind = pick_bio(rec)
        short_bio, life = split_bio(t2s(bio_text), bio_kind == 'wikipedia')
        # 统一生卒年标注：结构化字段优先，消除 ?/世纪/月日 等混乱格式
        _birth_year = rec.get('birth_year')
        _death_year = rec.get('death_year')
        short_bio = normalize_life_years(short_bio, _birth_year, _death_year)
        life = normalize_life_years(life, _birth_year, _death_year)

        # 代表作：优先唐诗三百首，其次 notables_works 中的中文条目
        def uniq_titles(seq):
            out, seen = [], set()
            for t in seq:
                c = clean_work_title(t)
                if len(c) < 1 or c in seen:
                    continue
                seen.add(c)
                out.append(c)
            return out

        major = uniq_titles(famous.get(name, []))[:8]
        if len(major) < 3:
            extra = [t2s(w) for w in (rec.get('notable_works') or [])
                     if re.search(r'[\u4e00-\u9fa5]', t2s(w))]
            major = uniq_titles(major + extra)[:8]
        if len(major) < 3:
            more = [t2s((w.get('title') or '').strip()) for w in works]
            major = uniq_titles(major + more)[:8]

        poem_count = len(works)
        tier = 1 if poem_count >= TIER1_MIN_POEMS else (2 if bio_text else 3)
        pid = f"P{len(index):04d}"

        alias = sorted(raw_alias.get(name, set()) - {name})

        index.append({
            'id': pid,
            'name': name,
            'alias': alias,
            'dynasty': '唐',
            'period': rec.get('period', ''),
            'birth': rec.get('birth_year') or '',
            'death': rec.get('death_year') or '',
            'title': POET_TITLES.get(name, ''),
            'poemCount': poem_count,
            'summary': short_bio[:48],
            'hasDetail': tier <= 2,
            'tier': tier,
        })

        details[name] = {
            'id': pid,
            'name': name,
            'alias': alias,
            'dynasty': '唐',
            'period': rec.get('period', ''),
            'birth': rec.get('birth_year') or '',
            'death': rec.get('death_year') or '',
            'birthPlace': PLACE_CN.get(rec.get('birth_place', '') or '',
                                       t2s(rec.get('birth_place', '') or '')),
            'styleNames': [t2s(x) for x in (rec.get('style_names') or [])],
            'title': POET_TITLES.get(name, ''),
            'avatar': rec.get('image_url', '') or '',
            'wikipedia': rec.get('wikipedia_url', '') or '',
            'bio': short_bio,
            'life': life,
            'bioSource': bio_kind,
            'majorWorks': major,
            'poemCount': poem_count,
            'occupations': rec.get('occupations', []) or [],
            'wikidataId': rec.get('wikidata_id', '') or '',
            'tier': tier,
        }

        poem_bank[name] = [
            {'title': t2s((w.get('title') or '').strip()),
             'content': [t2s(x) for x in (w.get('poem') or [])]}
            for w in works[:60]
        ]

    # ---- 5. 排序并重排 id ----
    index.sort(key=lambda x: -x['poemCount'])
    for i, item in enumerate(index):
        new_id = f"P{i:04d}"
        details[item['name']]['id'] = new_id
        item['id'] = new_id

    # ---- 6. 写出 ----
    out.mkdir(parents=True, exist_ok=True)
    (out / 'poets-index.json').write_text(
        json.dumps(index, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')

    shard_dir = out / 'poets'
    shard_dir.mkdir(exist_ok=True)
    for old in shard_dir.glob('*.json'):
        old.unlink()

    ordered = sorted(details.values(), key=lambda d: d['id'])
    shard_map = {}
    for i in range(0, len(ordered), SHARD_SIZE):
        chunk = ordered[i:i + SHARD_SIZE]
        sname = f'detail-{i // SHARD_SIZE:03d}.json'
        (shard_dir / sname).write_text(
            json.dumps(chunk, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        for d in chunk:
            shard_map[d['id']] = sname

    (out / 'shard-map.json').write_text(
        json.dumps(shard_map, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')

    (out / 'poems.json').write_text(
        json.dumps(poem_bank, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')

    # ---- 7. 概要 ----
    t = {1: 0, 2: 0, 3: 0}
    for item in index:
        t[item['tier']] += 1

    def kb(p):
        return round(p.stat().st_size / 1024, 1)

    print('构建完成')
    print(f'  诗人总数      {len(index)}')
    print(f'  T1 完整详情   {t[1]}')
    print(f'  T2 基础详情   {t[2]}')
    print(f'  T3 仅索引     {t[3]}')
    print(f'  索引体积      {kb(out / "poets-index.json")} KB')
    print(f'  详情分片      {len(list(shard_dir.glob("*.json")))} 个')
    print(f'  作品库体积    {kb(out / "poems.json")} KB')


if __name__ == '__main__':
    build()
