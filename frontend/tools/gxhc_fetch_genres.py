#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
从国学荟萃(guoxuehuicui.com)抓取诗人的体裁/题材分类标签。

站点结构：
  列表页 /shiren/tangchao/  (第1页) /shiren/tangchao/index_N.html (第N页, 共165页, 3289人)
  每页 20 位诗人, 列表项: <h2 class="inline"><a href="/shiren/{slug}/">{中文名}</a>
  详情页 /shiren/{slug}/:
    分类区块      <ul class="list-inline filter-by-author"><li>分类：</li>...<a href="/gushi/{cat}/{slug}.html">{标签}({数量})</a>
    词牌分类区块  <ul class="list-inline filter-by-author"><li>词牌分类：</li>...

输出: tools/gxhc_genres.json  { 中文名: {slug, categories:[{name,count,category}], cipai:[...]} }

用法:
  python tools/gxhc_fetch_genres.py --pages 3       # 抓前3页(约60人)试点
  python tools/gxhc_fetch_genres.py --pages 165     # 全量
  python tools/gxhc_fetch_genres.py --pages 3 --dry  # 只抓列表不抓详情
"""
import sys, os, re, json, time, argparse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

BASE = 'https://www.guoxuehuicui.com'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'tools', 'gxhc_genres.json')
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}

POET_RE = re.compile(r'<h2 class="inline">\s*<a href="/shiren/([a-z0-9]+)/"[^>]*>([^<]+)</a>')
TAG_RE = re.compile(r'<a href="([^"]*)"[^>]*>\s*([^<（(]+?)\s*[（(](\d+)[）)]\s*</a>')

# 选本/合集（非体裁非题材）
ANTHOLOGY_KW = ('三百首', '必背', '全集', '精选', '大全', '诗集', '名篇', '鉴赏', '名句', '诗词曲')
# 体裁关键词
GENRE_KW = ('律诗', '绝句', '古诗', '乐府', '歌辞', '排律', '杂诗', '古风', '楚辞', '散曲', '小令')


def classify_tag(href, name):
    """把标签分为 anthology(选本)/genre(体裁)/theme(题材)"""
    n = name.strip()
    if any(k in n for k in ANTHOLOGY_KW):
        return 'anthology'
    # "古诗词"不是体裁(如"中国最美古诗词"是选本), 先排除
    if '古诗词' in n:
        return 'anthology'
    if any(k in n for k in GENRE_KW):
        return 'genre'
    # slug 辅助判断体裁
    slug = href.rsplit('/', 1)[-1].split('.')[0]
    if any(k in slug for k in ('lvshi', 'jueju', 'gushi', 'yuefu', 'geci', 'pailv')):
        return 'genre'
    return 'theme'


def fetch(url, retry=2):
    for k in range(retry + 1):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=20) as r:
                return r.read().decode('utf-8', 'ignore')
        except Exception as e:
            if k == retry:
                print(f'  [FAIL] {url} :: {e}', file=sys.stderr)
                return None
            time.sleep(0.6 * (k + 1))


def list_page(p):
    url = BASE + '/shiren/tangchao/' if p == 1 else f'{BASE}/shiren/tangchao/index_{p}.html'
    html = fetch(url)
    if not html:
        return []
    return [(slug, name.strip()) for slug, name in POET_RE.findall(html)]


def extract_block(html, marker):
    """从 marker 所在的 <ul> 提取到 </ul>"""
    i = html.find(marker)
    if i < 0:
        return []
    end = html.find('</ul>', i)
    if end < 0:
        end = i + 3000
    return TAG_RE.findall(html[i:end])


def parse_detail(slug):
    html = fetch(f'{BASE}/shiren/{slug}/')
    if not html:
        return None
    cats = extract_block(html, '分类：</li>')
    cipai = extract_block(html, '词牌分类：</li>')

    genres, themes, anthologies = [], [], []
    for href, n, c in cats:
        n = n.strip()
        if not n:
            continue
        item = {'name': n, 'count': int(c)}
        kind = classify_tag(href, n)
        if kind == 'genre':
            genres.append(item)
        elif kind == 'anthology':
            anthologies.append(item)
        else:
            themes.append(item)

    return {
        'slug': slug,
        'genres': genres,         # 体裁(律诗/绝句/乐府...)
        'themes': themes,         # 题材(送别/思乡/月亮/春天...)
        'anthologies': anthologies,  # 选本(唐诗三百首等, 一般不展示)
        'cipai': [{'name': n.strip(), 'count': int(c)} for href, n, c in cipai if n.strip()],
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--pages', type=int, default=3)
    ap.add_argument('--dry', action='store_true', help='只抓列表, 不抓详情')
    ap.add_argument('--workers', type=int, default=6)
    args = ap.parse_args()

    print(f'=== 抓列表页 1..{args.pages} ===')
    poets = {}
    for p in range(1, args.pages + 1):
        items = list_page(p)
        for slug, name in items:
            poets.setdefault(slug, name)  # 去重, 保留首次
        print(f'  第{p}页: {len(items)}位, 累计去重 {len(poets)}位')
        time.sleep(0.3)

    if args.dry:
        print('\n[dry] 诗人清单(前30):')
        for slug, name in list(poets.items())[:30]:
            print(f'  {name}  {slug}')
        return

    print(f'\n=== 抓详情页 {len(poets)}位 (并发{args.workers}) ===')
    result = {}
    done = 0
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        futures = {ex.submit(parse_detail, slug): (slug, name) for slug, name in poets.items()}
        for fut in as_completed(futures):
            slug, name = futures[fut]
            data = fut.result()
            done += 1
            if data:
                data['name'] = name
                result[name] = data
            if done % 10 == 0:
                print(f'  进度 {done}/{len(poets)}')

    # 按列表顺序重排(并发完成顺序不稳定), 保证结果可复现
    ordered = {}
    for slug, name in poets.items():
        if name in result:
            ordered[name] = result[name]
    result = ordered

    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(result, f, ensure_ascii=False, indent=1)

    # 统计
    with_g = sum(1 for v in result.values() if v['genres'])
    with_t = sum(1 for v in result.values() if v['themes'])
    with_ci = sum(1 for v in result.values() if v['cipai'])
    print(f'\n完成: {len(result)}/{len(poets)}位')
    print(f'  有体裁: {with_g}位 | 有题材: {with_t}位 | 有词牌: {with_ci}位')
    print(f'  输出: {OUT}')
    # 样例
    for name in ['李白', '杜甫', '白居易']:
        if name in result:
            v = result[name]
            print(f'\n  [{name}]')
            print(f'     体裁({len(v["genres"])}):', [(x['name'], x['count']) for x in v['genres'][:5]])
            print(f'     题材({len(v["themes"])}):', [(x['name'], x['count']) for x in v['themes'][:8]])
            if v['cipai']:
                print(f'     词牌:', [(x['name'], x['count']) for x in v['cipai']])


if __name__ == '__main__':
    main()
