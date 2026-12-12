# -*- coding: utf-8 -*-
"""
合并 byj233/ChinesePoetryLibrary(唐) 的赏析字段到 tang_famous_poems.csv。

数据源：
  - 目标：poems/tang_famous_poems.csv（19929 首，字段 id/title/author/content...）
  - 来源：byj233/ChinesePoetryLibrary 唐分片（CACHE 下 tang_0..54.json）
    每首含 appreciation(赏析) / translation(译文) / explanation(注释词条) / tags(标签)

匹配策略（按可靠性排序）：
  1. 规范化正文（去标点/空白/异体字）完全一致 -> 最可靠
  2. 规范化(标题+作者) 一致且正文前 20 字一致 -> 兜底（处理正文尾部异文）

产出：
  - public/data/poem-appreciation.json  { meta, byId: {csv_id: {translation, appreciation, notes, tags,...}} }
  - tools/poem_appreciation_report.json 覆盖率报告

合规：数据为 MPL-2.0 / 仅学习用途、二次开发需开源。本仓库为公开课程项目(满足开源)，
      需在前端标注来源 "赏析/译文来自 ChinesePoetryLibrary(byj233, MPL-2.0)"。
"""
import os, csv, json, re, glob, collections, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV_PATH = os.path.join(ROOT, 'poems', 'tang_famous_poems.csv')
CACHE = r'C:\Users\zhuig\AppData\Local\Temp\byj_tang_cache'
OUT_DIR = os.path.join(ROOT, 'frontend', 'public', 'data', 'appreciation')  # 分片目录
OUT_FULL = os.path.join(ROOT, 'tools', '_appreciation_full.json')  # 完整母本(不提交,供样例/校验)
REPORT = os.path.join(ROOT, 'tools', 'poem_appreciation_report.json')

# 异体字/通假归一（常见全唐诗异文）
VARIANTS = {
    '谿': '溪', '巖': '岩', '峰': '峰', '雲': '云', '車': '车', '馬': '马',
    '樓': '楼', '煙': '烟', '歸': '归', '飛': '飞', '學': '学', '實': '实',
    '劒': '剑', '劍': '剑', '襃': '褒', '歲': '岁', '亀': '龟', '辤': '辞',
}
PUNCT = re.compile(r'[\s\u3000，。！？、；：,.!?;:（）()《》〈〉「」『』“”‘’\u201c\u201d\u2018\u2019\[\]【】—…·、｡]')

def norm(text):
    if not text:
        return ''
    t = unicodedata.normalize('NFKC', text)
    t = ''.join(VARIANTS.get(ch, ch) for ch in t)
    return PUNCT.sub('', t)

def norm_title(title):
    t = norm(title)
    # 去曲辞前缀，如 "鼓吹曲辞艾如张" -> "艾如张"
    prefixes = ['鼓吹曲辞', '相和歌辞', '横吹曲辞', '乐府', '杂曲歌辞', '清商曲辞',
                '舞曲歌辞', '琴曲歌辞', '近代曲辞', '杂歌谣辞', '新乐府辞']
    for p in prefixes:
        if t.startswith(p) and len(t) > len(p) + 1:
            t = t[len(p):]
            break
    # 去题号： 帝京篇十首 一 -> 帝京篇十首
    t = re.sub(r'[一二三四五六七八九十百]+$', '', t)
    return t

def main():
    # 1) 读 CSV
    with open(CSV_PATH, encoding='utf-8-sig') as f:
        rows = list(csv.DictReader(f))
    print('CSV 诗数', len(rows))

    # 2) 读来源分片
    files = sorted(glob.glob(os.path.join(CACHE, 'tang_*.json')),
                   key=lambda p: int(re.search(r'tang_(\d+)', p).group(1)))
    if not files:
        raise SystemExit('未找到分片缓存，请先运行下载脚本')
    pool = []
    for fp in files:
        try:
            pool.extend(json.load(open(fp, encoding='utf-8')))
        except Exception as e:
            print('跳过损坏分片', os.path.basename(fp), repr(e))
    print('来源诗数', len(pool))

    # 3) 建索引
    by_content = {}       # norm(content) -> 来源诗
    by_title_author = {}  # (norm_title, author) -> [来源诗]
    by_prefix = {}        # norm(content)[:15] -> [来源诗]（异文补救用）
    for p in pool:
        c = norm(p.get('content'))
        if c and c not in by_content:
            by_content[c] = p
        if c:
            by_prefix.setdefault(c[:15], []).append(p)
        key = (norm_title(p.get('title')), norm(p.get('author')))
        by_title_author.setdefault(key, []).append(p)

    # 4) 匹配
    by_id = {}
    stat = collections.Counter()
    for r in rows:
        cid = r['id']
        nc = norm(r.get('content'))
        src = by_content.get(nc)
        if src:
            stat['正文精确'] += 1
        else:
            key = (norm_title(r.get('title')), norm(r.get('author')))
            cands = by_title_author.get(key, [])
            # 正文前 20 字一致才算命中（防同题异作误配）
            for c in cands:
                if nc[:20] and norm(c.get('content'))[:20] == nc[:20]:
                    src = c
                    stat['标题作者+正文前缀'] += 1
                    break
        if not src and nc:
            # 3) 异文补救：正文前 15 字相同且长度差 <12%（应对少量字词异文）
            for c in by_prefix.get(nc[:15], []):
                cc = norm(c.get('content'))
                if not cc:
                    continue
                if abs(len(nc) - len(cc)) / max(len(nc), len(cc)) < 0.12:
                    src = c
                    stat['正文前缀15+长度校正'] += 1
                    break
        if not src:
            stat['未匹配'] += 1
            continue
        appreciation = (src.get('appreciation') or '').strip()
        translation = (src.get('translation') or '').strip()
        explanation = src.get('explanation') or []
        notes = []
        if isinstance(explanation, list):
            for e in explanation:
                if isinstance(e, dict) and e.get('word'):
                    notes.append({'w': e['word'], 'm': (e.get('meaning') or '').strip()})
        tags = src.get('tags') or []
        # 只保留有实质内容的记录
        if appreciation or translation or notes:
            by_id[cid] = {
                't': src.get('title'),
                'tr': translation,
                'ap': appreciation,
                'no': notes,
                'tg': tags,
                'pid': src.get('poetry_id'),
            }

    total = len(rows)
    matched = total - stat['未匹配']
    report = {
        'source': 'byj233/ChinesePoetryLibrary (唐)',
        'license': 'MPL-2.0 / 仅学习用途，二次开发需开源',
        'csv_total': total,
        'pool_total': len(pool),
        'matched': matched,
        'with_content': len(by_id),
        'coverage_pct': round(matched / total * 100, 2),
        'match_types': dict(stat),
    }
    # 5) 输出：完整母本(tools,不提交) + 按 id 首字符分片(public,前端按需加载)
    json.dump(by_id, open(OUT_FULL, 'w', encoding='utf-8'),
              ensure_ascii=False, separators=(',', ':'))
    os.makedirs(OUT_DIR, exist_ok=True)
    shards = collections.defaultdict(dict)
    for cid, v in by_id.items():
        shards[cid[0]][cid] = v
    total_shard = 0
    for k, part in sorted(shards.items()):
        fp = os.path.join(OUT_DIR, 'app_%s.json' % k)
        json.dump(part, open(fp, 'w', encoding='utf-8'),
                  ensure_ascii=False, separators=(',', ':'))
        total_shard += os.path.getsize(fp)
    # 清单：id -> 所属分片
    manifest = {cid: cid[0] for cid in by_id}
    json.dump(manifest, open(os.path.join(OUT_DIR, 'manifest.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, separators=(',', ':'))
    json.dump(report, open(REPORT, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print('\n匹配统计:', json.dumps(report, ensure_ascii=False, indent=2))
    print('\n分片数', len(shards), '分片总计 %.1fMB' % (total_shard / 1048576))
    print('完整母本', OUT_FULL, '%.1fMB' % (os.path.getsize(OUT_FULL) / 1048576))

if __name__ == '__main__':
    main()
