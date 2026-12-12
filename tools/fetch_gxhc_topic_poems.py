# -*- coding: utf-8 -*-
"""
从国学荟萃(guoxuehuicui.com)抓取指定诗人的「题材 → 诗」清单。

流程：
  1. 抓 /shiren/{slug}/ 诗人页，解析题材链接 /gushi/{topic}/{slug}.html
     用 gxhc_genres.json 的 themes 名称集合过滤掉体裁/选本/词牌
  2. 对每个题材抓首页 + 分页 _{n}.html（每页 20 条，按 count 计算页数）
  3. 解析每条 <li> 的诗题与正文

产物：tools/gxhc_topic_poems.json
  { 诗人: { 题材: [ {t:标题, c:正文, u:来源url}, ... ] } }

限速 + 重试；只抓公开页面，不绕验证码。
用法：
  python tools/fetch_gxhc_topic_poems.py                 # 默认 白居易 李白
  python tools/fetch_gxhc_topic_poems.py 杜甫 王维        # 指定诗人
"""
import os, re, json, sys, time, urllib.request

BASE = 'https://www.guoxuehuicui.com'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GENRES = os.path.join(ROOT, 'frontend', 'tools', 'gxhc_genres.json')
OUT = os.path.join(ROOT, 'tools', 'gxhc_topic_poems.json')
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'}
DELAY = 0.15
RETRY = 2

LINK_RE = re.compile(r'<a\s+href="(/gushi/([a-z0-9_]+)/' + r'{slug}' + r'\.html)"[^>]*>\s*([^<（(]+?)\s*[（(](\d+)\s*[）)]\s*</a>')
ITEM_RE = re.compile(r'<li>\s*\d+\.《<a[^>]*>(.*?)</a>》.*?<span class="content">(.*?)</span>', re.S)


def fetch(url):
    """抓一个 URL，失败重试；404 直接返回 None（有些题材分页不存在）"""
    last = None
    for attempt in range(RETRY + 1):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read().decode('utf-8-sig', 'ignore')
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None
            last = e
            if attempt < RETRY:
                time.sleep(1.2 * (attempt + 1))
        except Exception as e:
            last = e
            if attempt < RETRY:
                time.sleep(1.2 * (attempt + 1))
    print(f'    [警告] 抓取失败（已跳过）: {url} -> {last}')
    return None


def save(path, data):
    """原子写盘，防止中途失败丢失已完成数据"""
    tmp = path + '.tmp'
    json.dump(data, open(tmp, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    os.replace(tmp, path)


def strip_tags(s):
    return re.sub(r'<[^>]+>', '', s).strip()


def parse_topic_links(html, slug, theme_names):
    """解析诗人页里的题材链接，返回 {题材名: {href, count}}"""
    pat = re.compile(
        r'<a\s+href="(/gushi/([a-z0-9_]+)/' + re.escape(slug) + r'\.html)"[^>]*>\s*([^<（(]+?)\s*[（(](\d+)\s*[）)]\s*</a>'
    )
    out = {}
    for href, topic_slug, name, cnt in pat.findall(html):
        name = name.strip()
        if name not in theme_names:
            continue
        out[name] = {'href': href, 'slug': topic_slug, 'count': int(cnt)}
    return out


def parse_items(html):
    """解析题材页诗列表"""
    m = re.search(r'<ul class="simple-shiciqu[^"]*"[^>]*>(.*?)</ul>', html, re.S)
    if not m:
        return []
    result = []
    for title, content in ITEM_RE.findall(m.group(1)):
        result.append({
            't': strip_tags(title),
            'c': re.sub(r'\s+', '', strip_tags(content)),
        })
    return result


def main():
    # 支持 --file <名单json> 批量读诗人名（数量多时避免命令行过长）
    if len(sys.argv) >= 3 and sys.argv[1] == '--file':
        names = json.load(open(sys.argv[2], encoding='utf-8'))
    else:
        names = sys.argv[1:] or ['白居易', '李白']
    gx = json.load(open(GENRES, encoding='utf-8'))
    # 断点续传：已有母本则载入，跳过已完成的诗人
    result = {}
    if os.path.exists(OUT):
        try:
            result = json.load(open(OUT, encoding='utf-8'))
            print(f'载入已有母本，已完成诗人: {list(result.keys())}')
        except Exception:
            result = {}
    for name in names:
        if name in result and result[name]:
            print(f'\n=== {name} 已完成，跳过 ===')
            continue
        meta = gx.get(name)
        if not meta or not meta.get('slug'):
            print('跳过（无 slug）:', name)
            continue
        slug = meta['slug']
        theme_names = {t['name'] for t in meta.get('themes', [])}
        print(f'\n=== {name} (slug={slug}, 题材 {len(theme_names)} 个) ===')

        poet_html = fetch(f'{BASE}/shiren/{slug}/')
        time.sleep(DELAY)
        topics = parse_topic_links(poet_html, slug, theme_names)
        print(f'诗人页匹配到题材链接 {len(topics)} 个')

        poems_by_topic = {}
        total_items = 0
        for ti, (topic, info) in enumerate(topics.items(), 1):
            # 断点续传：同一诗人内已抓过的题材跳过
            if topic in poems_by_topic:
                total_items += len(poems_by_topic[topic])
                continue
            items = []
            pages = max(1, (info['count'] + 19) // 20)
            for p in range(1, pages + 1):
                suffix = '' if p == 1 else f'_{p}'
                url = f'{BASE}/gushi/{info["slug"]}/{slug}{suffix}.html'
                html = fetch(url)
                if html is None:
                    continue
                batch = parse_items(html)
                for it in batch:
                    it['u'] = url
                items.extend(batch)
                time.sleep(DELAY)
            # 同一诗题可能在榜单里重复（不同来源 id），按标题+正文去重
            seen = set()
            uniq = []
            for it in items:
                key = (it['t'], it['c'][:30])
                if key in seen:
                    continue
                seen.add(key)
                uniq.append(it)
            poems_by_topic[topic] = uniq
            total_items += len(uniq)
            # 每抓 10 个题材就增量写盘，崩溃也不丢
            if ti % 10 == 0 or ti == len(topics):
                result[name] = poems_by_topic
                save(OUT, result)
            if ti % 10 == 0 or ti == len(topics):
                print(f'  [{ti}/{len(topics)}] {topic}: {len(uniq)} 首（累计 {total_items}）', flush=True)
        result[name] = poems_by_topic
        save(OUT, result)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    size = os.path.getsize(OUT) / 1024
    print(f'\n输出 {OUT}  {size:.0f} KB')
    for n, d in result.items():
        print(f'  {n}: {len(d)} 题材, {sum(len(v) for v in d.values())} 条诗记录')


if __name__ == '__main__':
    main()
