# -*- coding: utf-8 -*-
"""探测：用 wbgetentities 批量查 P18（图像）覆盖率。"""
import json, urllib.request, urllib.parse, sys, time

SRC = 'D:/知识图谱课程项目/_data_probe/authors.json'
API = 'https://www.wikidata.org/w/api.php'
UA = 'PoetryKG-course-project/1.0 (educational)'

def norm(q):
    q = str(q).strip()
    return q if q.startswith('Q') else 'Q' + q

def fetch_batch(qids):
    params = {
        'action': 'wbgetentities',
        'ids': '|'.join(qids),
        'props': 'claims',
        'format': 'json',
    }
    url = API + '?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)

def main(limit):
    d = json.load(open(SRC, encoding='utf-8'))
    items = [(name, norm(v['wikidata_id'])) for name, v in d.items() if v.get('wikidata_id')][:limit]
    qmap = {q: n for n, q in items}
    have, checked = set(), 0
    for i in range(0, len(items), 50):
        batch = items[i:i + 50]
        try:
            data = fetch_batch([q for _, q in batch])
        except Exception as e:
            print('批次失败', i, type(e).__name__, e)
            continue
        ents = data.get('entities', {})
        for q in [q for _, q in batch]:
            checked += 1
            claims = ents.get(q, {}).get('claims', {})
            if 'P18' in claims:
                have.add(q)
        time.sleep(0.4)
    print('样本 %d，已查 %d，其中有 P18 图像: %d (%.0f%%)' % (
        len(items), checked, len(have), 100.0 * len(have) / max(1, checked)))
    print('示例:', ', '.join(qmap.get(q, q) for q in list(have)[:25]))

if __name__ == '__main__':
    main(int(sys.argv[1]) if len(sys.argv) > 1 else 120)
