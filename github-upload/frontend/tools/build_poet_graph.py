# -*- coding: utf-8 -*-
"""
生成「诗人知识图谱」前端数据（几十位著名唐代诗人）。

为什么要生成而不是手写：
- 诗人库 poets-index.json 有 2573 人，id 形如 P0002；
- 旧图谱用的是 p1/p2 这种演示 id，两边对不上，导致从诗人卡片点进去
  聚焦时命中不了节点。这里直接用索引里的真实 id，保证聚焦链路打通。

数据来源：
- public/data/poets-index.json —— 姓名 -> 真实 id / 摘要
关系（好友/兄弟/同流派/祖籍）为教学演示用的通行说法，按「姓名」声明，
脚本自动翻译成真实 id，避免手写 id 出错。

输出：src/data/poetGraph.js
"""

import json
import os
import glob
import sys
import collections

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import poem_tag_taxonomy as tx

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_PATH = os.path.join(ROOT, 'public', 'data', 'poets-index.json')
DETAIL_DIR = os.path.join(ROOT, 'public', 'data', 'poets')
OUT_PATH = os.path.join(ROOT, 'src', 'data', 'poetGraph.js')

# ---------------------------------------------------------------------------
# 1. 纳入图谱的著名唐代诗人（按姓名，脚本自动查真实 id）
# ---------------------------------------------------------------------------
POET_NAMES = [
    '李白', '杜甫', '王维', '孟浩然', '白居易', '元稹', '刘禹锡', '柳宗元',
    '韩愈', '孟郊', '贾岛', '李贺', '高适', '岑参', '王昌龄', '王之涣',
    '李颀', '常建', '韦应物', '裴迪', '张九龄', '陈子昂', '贺知章', '崔颢',
    '王勃', '杨炯', '卢照邻', '骆宾王', '李商隐', '杜牧', '温庭筠', '韦庄',
    '冯延巳', '张籍', '王建', '李绅', '王缙', '白行简', '刘长卿', '张若虚',
    '张继', '杜荀鹤', '皎然', '元结', '李益', '钱起', '卢纶', '韩翃', '司空曙',
]

# ---------------------------------------------------------------------------
# 2. 实体类别（删掉了朝代实体：全为唐代诗人，无区分度）
#    前 4 类固定；标签类节点（题材/地名/时令…）的类别按实际出现动态追加，
#    语义分类直接复用诗人小卡的 poem_tag_taxonomy，保证两处口径完全一致。
# ---------------------------------------------------------------------------
BASE_CATEGORIES = [
    {'name': '诗人', 'key': 'Poet', 'color': '#e8834a'},
    {'name': '流派', 'key': 'School', 'color': '#7b6fb0'},
    {'name': '祖籍', 'key': 'Origin', 'color': '#4a8f6b'},
    {'name': '体裁', 'key': 'Genre', 'color': '#b07aa1'},
    {'name': '代表作', 'key': 'Work', 'color': '#d08a4a'},
]
WORK_CATEGORY_INDEX = len(BASE_CATEGORIES) - 1

# 中文类别 -> 图谱类别 key / 颜色（与 poet_tag_taxonomy.CATEGORY_ORDER 对齐）
LABEL_KEYS = {
    '题材': 'Theme',
    '载体': 'Carrier',
    '表达方式': 'Expression',
    '风格': 'Style',
    '体式': 'Form',
    '时令天象': 'Season',
    '节日民俗': 'Festival',
    '植物花卉': 'Plant',
    '动物': 'Animal',
    '地名名胜': 'Place',
    '情感主题': 'Emotion',
    '人物': 'Role',
    '生活场景': 'Life',
    '词牌': 'Cipai',
    '其他': 'Tag',
}
LABEL_COLORS = {
    '题材': '#4d9fb5',
    '载体': '#9c8a6b',
    '表达方式': '#7f9e7a',
    '风格': '#b07aa1',
    '体式': '#8f8fbf',
    '时令天象': '#6ba3c7',
    '节日民俗': '#c78f6b',
    '植物花卉': '#7aa86b',
    '动物': '#b58f5a',
    '地名名胜': '#6b8f9c',
    '情感主题': '#c07b8f',
    '人物': '#a8805a',
    '生活场景': '#8f9e6b',
    '词牌': '#9b7bb0',
    '其他': '#8a8a8a',
}
# 边上的关系词（hover 才显示）
EDGE_VALUE = {
    '题材': '涉题材',
    '载体': '写于',
    '表达方式': '用',
    '风格': '属',
    '体式': '用体',
    '时令天象': '写时令',
    '节日民俗': '写节令',
    '植物花卉': '咏植物',
    '动物': '咏动物',
    '地名名胜': '涉地名',
    '情感主题': '写情',
    '人物': '写人物',
    '生活场景': '写生活',
    '词牌': '按词牌',
    '其他': '相关',
}

# 体裁/标签不再裁剪：与诗人卡片保持完全一致，卡片上有就进图谱。
# 常量保留仅为兼容旧调用，取值已放宽到实际数据不可能触及的上限。
GENRE_TOP_N = 999
GENRE_MIN_POETS = 1
THEME_TOP_N = 999
THEME_MIN_POETS = 1

# 体裁归一：国学荟萃的「相和歌辞」是乐府曲调名，与「乐府 / 乐府三绝」同属乐府体式，
# 统一合并为一个「乐府」体裁节点（同一诗人多条合并计数），避免同类曲调各占一个节点。
GENRE_ALIAS = {
    '相和歌辞': '乐府',
    '乐府三绝': '乐府',
}

# 题材与流派同义时不再删除题材边：题材作为「内容标签」独立成类，
# 与流派（创作群体/主张）维度不同，山水田园诗、边塞诗等题材节点全部保留。

# ---------------------------------------------------------------------------
# 3. 流派 -> 成员（同流派关系）
# ---------------------------------------------------------------------------
SCHOOLS = {
    '浪漫主义': ['李白'],
    '现实主义': ['杜甫'],
    '山水田园': ['王维', '孟浩然', '常建', '韦应物', '裴迪'],
    '边塞诗派': ['高适', '岑参', '王昌龄', '王之涣', '李颀', '李益'],
    '新乐府': ['白居易', '元稹', '张籍', '王建', '李绅'],
    '韩孟诗派': ['韩愈', '孟郊', '贾岛', '李贺'],
    # 晚唐五代词派，温庭筠、韦庄为晚唐，冯延巳入南唐（索引朝代字段统一标为唐）
    '花间词派': ['温庭筠', '韦庄', '冯延巳'],
    '初唐四杰': ['王勃', '杨炯', '卢照邻', '骆宾王'],
    # 十才子中图谱内收录的四位（刘长卿同属大历时期但不在此列，不并入）
    '大历十才子': ['钱起', '卢纶', '韩翃', '司空曙'],
}

# ---------------------------------------------------------------------------
# 4. 祖籍地 -> 诗人（祖籍关系）
# ---------------------------------------------------------------------------
ORIGINS = {
    '陇西': ['李白'],
    '河南巩县': ['杜甫'],
    '太原': ['王维', '白居易'],
    '襄阳': ['孟浩然'],
    '昌黎': ['韩愈'],
    '河东': ['柳宗元'],
    '洛阳': ['刘禹锡', '元稹'],
    '京兆': ['杜牧'],
    '怀州': ['李商隐'],
}

# ---------------------------------------------------------------------------
# 5. 好友 / 兄弟关系（历史通行说法，教学演示用）
# ---------------------------------------------------------------------------
FRIENDS = [
    ('李白', '杜甫'), ('李白', '孟浩然'), ('李白', '贺知章'),
    ('王维', '孟浩然'), ('王维', '裴迪'), ('张九龄', '王维'),
    ('白居易', '元稹'), ('白居易', '刘禹锡'), ('柳宗元', '刘禹锡'),
    ('韩愈', '柳宗元'), ('韩愈', '孟郊'), ('韩愈', '贾岛'),
    ('高适', '岑参'), ('高适', '王昌龄'), ('岑参', '王昌龄'),
    ('孟郊', '贾岛'), ('元稹', '张籍'), ('白居易', '张籍'),
]
BROTHERS = [
    ('王维', '王缙'), ('白居易', '白行简'),
]

# ---------------------------------------------------------------------------
# 6. 常用诗人的精炼简介（其余用索引里的摘要兜底）
# ---------------------------------------------------------------------------
BIOS = {
    '李白': '字太白，号青莲居士，唐代浪漫主义诗人，被后人誉为“诗仙”。诗风豪放飘逸，想象奇特，代表作有《静夜思》《将进酒》《蜀道难》。',
    '杜甫': '字子美，自号少陵野老，唐代现实主义诗人，被尊为“诗圣”，其诗被称为“诗史”。诗风沉郁顿挫，代表作有《登高》《春望》、“三吏三别”。',
    '王维': '字摩诘，唐代山水田园诗人，被苏轼评为“诗中有画，画中有诗”，世称“王右丞”。与孟浩然并称“王孟”，代表作有《山居秋暝》《相思》。',
    '孟浩然': '唐代山水田园诗人，与王维并称“王孟”，隐居襄阳，诗风清淡自然，长于五言，代表作有《春晓》《过故人庄》。',
    '白居易': '字乐天，号香山居士，唐代现实主义诗人，倡导新乐府运动，诗风通俗平易，代表作有《长恨歌》《琵琶行》《卖炭翁》。',
    '元稹': '字微之，唐代诗人，与白居易同倡新乐府并称“元白”，代表作有《离思》《遣悲怀》。',
    '刘禹锡': '字梦得，唐代诗人，与柳宗元并称“刘柳”、与白居易并称“刘白”，诗风豪迈，代表作有《陋室铭》《乌衣巷》《秋词》。',
    '柳宗元': '字子厚，唐代文学家，唐宋八大家之一，与韩愈同倡古文运动并称“韩柳”，代表作有《江雪》《永州八记》。',
    '韩愈': '字退之，唐代文学家，唐宋八大家之首，倡导古文运动，与孟郊并称“韩孟”，代表作有《师说》《马说》《早春呈水部张十八员外》。',
    '高适': '字达夫，唐代边塞诗人，与岑参并称“高岑”，诗风雄浑悲壮，代表作有《燕歌行》《别董大》。',
    '岑参': '唐代边塞诗人，与高适并称“高岑”，两度出塞，诗风奇峭瑰丽，代表作有《白雪歌送武判官归京》。',
    '王昌龄': '字少伯，唐代边塞诗人，尤擅七绝，被誉为“七绝圣手”，代表作有《出塞》《芙蓉楼送辛渐》。',
    '李商隐': '字义山，号玉溪生，唐代诗人，擅长律绝，诗风含蓄隐晦，与杜牧并称“小李杜”，代表作有《无题》《夜雨寄北》。',
    '杜牧': '字牧之，号樊川居士，唐代诗人，与李商隐并称“小李杜”，诗风清丽俊爽，代表作有《阿房宫赋》《泊秦淮》《山行》。',
    '王勃': '字子安，初唐四杰之首，诗风清新刚健，代表作有《滕王阁序》《送杜少府之任蜀州》。',
    '陈子昂': '字伯玉，初唐诗人，提倡汉魏风骨，代表作有《登幽州台歌》。',
    '张若虚': '唐代诗人，与贺知章等并称“吴中四士”，代表作《春江花月夜》被誉为“孤篇盖全唐”。',
    '杨炯': '初唐四杰之一，以边塞征战诗见长，风格豪迈刚健，代表作有《从军行》。',
    '王建': '唐代诗人，与张籍同倡新乐府并称“张王”，擅长乐府诗与宫词，代表作有《十五夜望月》《宫词》。',
}


def load_index():
    with open(INDEX_PATH, encoding='utf-8') as f:
        data = json.load(f)
    return {p['name']: p for p in data}


def load_genres():
    """从详情分片读取每位诗人的体裁/题材/代表作（国学荟萃 + 诗人小卡同源数据）。
    返回 (genres_by_name, themes_by_name, works_by_name)：
      genres_by_name: name -> [(体裁, 数量), ...]  来自 genres
      themes_by_name: name -> [标签名, ...]        来自 poemTags
      works_by_name:  name -> [代表作标题, ...]   来自 majorWorks
    """
    genres_by = {}
    themes_by = {}
    works_by = {}
    for path in glob.glob(os.path.join(DETAIL_DIR, 'detail-*.json')):
        with open(path, encoding='utf-8') as f:
            for r in json.load(f):
                name = r.get('name')
                gs = r.get('genres') or []
                if gs:
                    merged = {}
                    for g in gs:
                        gname = GENRE_ALIAS.get(g.get('name'), g.get('name'))
                        if not gname:
                            continue
                        merged[gname] = merged.get(gname, 0) + g.get('count', 0)
                    top = sorted(merged.items(), key=lambda x: -x[1])[:GENRE_TOP_N]
                    if top:
                        genres_by[name] = top
                tags = r.get('poemTags') or []
                if tags:
                    themes_by[name] = list(tags)[:THEME_TOP_N * 3]
                works = r.get('majorWorks') or []
                if works:
                    works_by[name] = list(dict.fromkeys(w for w in works if w))
    return genres_by, themes_by, works_by


def clean_summary(text):
    """索引摘要可能截断，去掉明显未写完的尾巴。"""
    if not text:
        return ''
    text = text.strip()
    if text.endswith(('其著', '字', '号', '·', ',')):
        text = text.rstrip('其著字号·,') + '……'
    return text


def build():
    by_name = load_index()
    genres_by_name, themes_by_name, works_by_name = load_genres()

    missing = [n for n in POET_NAMES if n not in by_name]
    if missing:
        raise SystemExit('索引中缺少诗人: ' + ', '.join(missing))

    nodes = []
    links = []
    bios = {}

    # 头像排除名单已清空：用户已手动重新裁剪全部头像，图谱统一用图片节点。
    # 取景完全由图片本身决定（见 avatar-crop.js），不再过滤任何诗人。
    # 仅索引中 avatar 为空的诗人（如张若虚、张继，源站无图）会回退为文字节点。
    graph_avatar_exclude = set()

    # 诗人节点（携带头像，供知识图谱用图片替代节点）
    for name in POET_NAMES:
        p = by_name[name]
        avatar = '' if name in graph_avatar_exclude else (p.get('avatar', '') or '')
        nodes.append({
            'id': p['id'], 'name': name, 'label': 'Poet', 'category': 0,
            'dynasty': p.get('dynasty', '唐'),
            'avatar': avatar,
        })
        bios[p['id']] = BIOS.get(name) or clean_summary(p.get('summary'))

    # 流派节点 + 同流派关系
    for idx, (school, members) in enumerate(SCHOOLS.items(), start=1):
        sid = 's%d' % idx
        nodes.append({'id': sid, 'name': school, 'label': 'School', 'category': 1})
        for m in members:
            links.append({'source': by_name[m]['id'], 'target': sid, 'value': '同流派'})

    # 祖籍节点 + 祖籍关系
    for idx, (place, poets) in enumerate(ORIGINS.items(), start=1):
        oid = 'o%d' % idx
        nodes.append({'id': oid, 'name': place, 'label': 'Origin', 'category': 2})
        for m in poets:
            links.append({'source': by_name[m]['id'], 'target': oid, 'value': '祖籍'})

    # 好友 / 兄弟关系
    for a, b in FRIENDS:
        links.append({'source': by_name[a]['id'], 'target': by_name[b]['id'], 'value': '好友'})
    for a, b in BROTHERS:
        links.append({'source': by_name[a]['id'], 'target': by_name[b]['id'], 'value': '兄弟'})

    # 体裁节点 + 擅长关系（来自国学荟萃体裁分布）
    # 先统计每个体裁被几位图谱诗人擅长，过滤掉低频体裁保持图谱聚焦
    from collections import defaultdict
    genre_poets = defaultdict(list)  # 体裁 -> [(诗人, 数量)]
    for name in POET_NAMES:
        for genre, cnt in genres_by_name.get(name, []):
            if genre and cnt > 0:
                genre_poets[genre].append((name, cnt))
    kept_genres = {g: v for g, v in genre_poets.items() if len(v) >= GENRE_MIN_POETS}
    for idx, (genre, members) in enumerate(sorted(kept_genres.items(), key=lambda x: -len(x[1])), start=1):
        gid = 'g%d' % idx
        nodes.append({'id': gid, 'name': genre, 'label': 'Genre', 'category': 3})
        for name, cnt in members:
            links.append({'source': by_name[name]['id'], 'target': gid, 'value': '擅长', 'count': cnt})

    # 代表作节点 + 代表作关系（与诗人小卡「代表作」同源：详情分片 majorWorks）
    # 每位诗人单独建节点并带 poet 字段，点击时用「标题 + 作者」到诗词库定位。
    work_no = 0
    for name in POET_NAMES:
        for work in works_by_name.get(name, []):
            work_no += 1
            wid = 'w%d' % work_no
            nodes.append({
                'id': wid, 'name': work, 'label': 'Work',
                'category': WORK_CATEGORY_INDEX, 'poet': name, 'work': True,
            })
            links.append({'source': by_name[name]['id'], 'target': wid, 'value': '代表作'})

    # 标签节点（题材/地名/时令/节日/植物…）
    # 语义类别复用诗人小卡的 poem_tag_taxonomy，避免把「节气、地名」也塞进「题材」。
    # 只保留被 >= THEME_MIN_POETS 位图谱诗人共同涉及的，避免节点爆炸。
    theme_poets = defaultdict(list)  # 标签 -> [诗人名]
    for name in POET_NAMES:
        picked = 0
        for theme in themes_by_name.get(name, []):
            if picked >= THEME_TOP_N:
                break
            if not theme:
                continue
            theme_poets[theme].append(name)
            picked += 1
    kept_tags = {t: v for t, v in theme_poets.items() if len(v) >= THEME_MIN_POETS}

    # 按小卡的类别顺序分桶，只保留实际出现的类别
    buckets = defaultdict(list)
    for tag, members in kept_tags.items():
        buckets[tx.classify(tag)].append((tag, members))
    label_cats = [c for c in tx.CATEGORY_ORDER if buckets.get(c)]

    categories = list(BASE_CATEGORIES) + [
        {'name': c, 'key': LABEL_KEYS.get(c, 'Tag'), 'color': LABEL_COLORS.get(c, '#8a8a8a')}
        for c in label_cats
    ]
    cat_idx = {c['key']: i for i, c in enumerate(categories)}

    tag_no = 0
    for cat in label_cats:
        key = LABEL_KEYS.get(cat, 'Tag')
        for tag, members in sorted(buckets[cat], key=lambda x: -len(x[1])):
            tag_no += 1
            tid = 't%d' % tag_no
            nodes.append({'id': tid, 'name': tag, 'label': key, 'category': cat_idx[key], 'tag': True})
            for name in members:
                links.append({
                    'source': by_name[name]['id'],
                    'target': tid,
                    'value': EDGE_VALUE.get(cat, '相关'),
                })

    def js(name, value):
        return 'export const %s = %s\n' % (
            name, json.dumps(value, ensure_ascii=False, indent=2)
        )

    header = '''/**
 * 诗人知识图谱数据（由 tools/build_poet_graph.py 生成，请勿手改）
 *
 * 节点 id 直接复用诗人库 poets-index.json 的真实 id（如 P0002），
 * 这样从诗人卡片点「知识图谱」时聚焦才能命中对应节点。
 * 维护几十位著名唐代诗人的关系：好友 / 兄弟 / 同流派 / 祖籍 / 擅长体裁 / 涉题材等。
 * 体裁、标签、代表作均来自诗人小卡同源的详情分片（genres / poemTags / majorWorks），
 * 全为唐代诗人故不设朝代实体。标签不再按数量裁剪，卡片上有就进图谱。
 * 体裁为格律形式（五/七言律绝）与乐府体（相和歌辞等曲调名已归一为「乐府」）；
 * 标签节点按诗人小卡的语义分层（poem_tag_taxonomy）分别归入
 * 题材 / 地名名胜 / 时令天象 / 节日民俗 / 植物花卉 / 动物 / 情感主题 / 表达方式 等类别，
 * 不再把节气、地名混在「题材」里。
 */

'''
    with open(OUT_PATH, 'w', encoding='utf-8') as f:
        f.write(header)
        f.write(js('POET_CATEGORIES', categories))
        f.write('\n')
        f.write(js('poetNodes', nodes))
        f.write('\n')
        f.write(js('poetLinks', links))
        f.write('\n')
        f.write(js('poetGraphBios', bios))

    n_genre = sum(1 for n in nodes if n['label'] == 'Genre')
    n_work = sum(1 for n in nodes if n['label'] == 'Work')
    n_tag = sum(1 for n in nodes if n.get('category', 0) >= len(BASE_CATEGORIES))
    print('诗人节点: %d, 关系: %d' % (len(POET_NAMES), len(links)))
    print('体裁节点: %d, 代表作节点: %d, 标签节点: %d, 其他(流派/祖籍): %d' % (
        n_genre, n_work, n_tag,
        len(nodes) - len(POET_NAMES) - n_genre - n_work - n_tag
    ))
    per = collections.Counter(
        categories[n['category']]['name'] for n in nodes
        if n.get('category', 0) >= len(BASE_CATEGORIES)
    )
    print('标签节点按类别:', dict(per))
    print('输出:', OUT_PATH)


if __name__ == '__main__':
    build()
