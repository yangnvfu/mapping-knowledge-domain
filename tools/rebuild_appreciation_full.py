# -*- coding: utf-8 -*-
"""
为扩容后的全量诗词库（64424 首）重建赏析数据，按原方法从 byj233/ChinesePoetryLibrary 唐数据集提取。

与 build_poem_appreciation.py（仅 19929 首）的区别：
  - 目标从 poems/tang_famous_poems.csv 改为 poems/index.json（扩容后全量）
  - 全量重建母本 + 16 个分片（非增量，保证一致）
  - 同步更新 index.json 的 hasApp 标志（前端据此显示"赏析"按钮）

匹配策略与原脚本完全一致（正文精确 → 标题作者+正文前缀 → 正文前缀15+长度校正）。

产物：
  - tools/_appreciation_full.json              完整母本（不提交）
  - frontend/public/data/appreciation/app_<k>.json  16 个分片
  - frontend/public/data/appreciation/manifest.json
  - frontend/public/data/poems/index.json      更新 hasApp
  - tools/poem_appreciation_report.json        覆盖率报告
"""
import os, json, re, glob, hashlib, collections, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'frontend', 'public', 'data')
POEMS = os.path.join(DATA, 'poems')
APP_DIR = os.path.join(DATA, 'appreciation')
OUT_FULL = os.path.join(ROOT, 'tools', '_appreciation_full.json')
REPORT = os.path.join(ROOT, 'tools', 'poem_appreciation_report.json')
INDEX = os.path.join(POEMS, 'index.json')
CACHE = r'C:\Users\zhuig\AppData\Local\Temp\byj_tang_cache'

VARIANTS = {'谿':'溪','巖':'岩','雲':'云','車':'车','馬':'马','樓':'楼','煙':'烟','歸':'归','飛':'飞','學':'学','實':'实','劒':'剑','劍':'剑','襃':'褒','歲':'岁','亀':'龟','辤':'辞'}
PUNCT = re.compile(r'[\s\u3000，。！？、；：,.!?;:（）()《》〈〉「」『』“”‘’\u201c\u201d\u2018\u2019\[\]【】—…·、｡]')

def norm(t):
    if not t: return ''
    t = unicodedata.normalize('NFKC', t)
    t = ''.join(VARIANTS.get(c, c) for c in t)
    return PUNCT.sub('', t)

def norm_title(title):
    t = norm(title)
    for p in ['鼓吹曲辞','相和歌辞','横吹曲辞','乐府','杂曲歌辞','清商曲辞','舞曲歌辞','琴曲歌辞','近代曲辞','杂歌谣辞','新乐府辞']:
        if t.startswith(p) and len(t) > len(p) + 1:
            t = t[len(p):]
            break
    return re.sub(r'[一二三四五六七八九十百]+$', '', t)

def main():
    index = json.load(open(INDEX, encoding='utf-8'))
    print('目标诗数', len(index))

    # 正文
    contents = {}
    for fp in glob.glob(os.path.join(POEMS, 'poems_*.json')):
        contents.update(json.load(open(fp, encoding='utf-8')))

    # 来源池
    pool = []
    for fp in sorted(glob.glob(os.path.join(CACHE, 'tang_*.json'))):
        pool.extend(json.load(open(fp, encoding='utf-8')))
    print('来源池', len(pool))

    by_content, by_title_author, by_prefix = {}, {}, {}
    for p in pool:
        c = norm(p.get('content'))
        if c and c not in by_content: by_content[c] = p
        if c: by_prefix.setdefault(c[:15], []).append(p)
        by_title_author.setdefault((norm_title(p.get('title')), norm(p.get('author'))), []).append(p)

    by_id = {}
    stat = collections.Counter()
    changed_app = 0
    for item in index:
        cid = item['id']
        nc = norm(contents.get(cid, ''))
        src = by_content.get(nc)
        if src: stat['正文精确'] += 1
        else:
            key = (norm_title(item['t']), norm(item['a']))
            for c in by_title_author.get(key, []):
                if nc[:20] and norm(c.get('content'))[:20] == nc[:20]:
                    src = c; stat['标题作者+前缀'] += 1; break
        if not src and nc:
            for c in by_prefix.get(nc[:15], []):
                cc = norm(c.get('content'))
                if cc and abs(len(nc) - len(cc)) / max(len(nc), len(cc)) < 0.12:
                    src = c; stat['前缀15+长度校正'] += 1; break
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
        if appreciation or translation or notes:
            by_id[cid] = {
                't': src.get('title'), 'tr': translation, 'ap': appreciation,
                'no': notes, 'tg': tags, 'pid': src.get('poetry_id'),
            }
            if not item.get('hasApp'):
                changed_app += 1
                item['hasApp'] = 1

    report = {
        'source': 'byj233/ChinesePoetryLibrary (唐)',
        'license': 'MPL-2.0 / 仅学习用途，二次开发需开源',
        'target_total': len(index),
        'pool_total': len(pool),
        'matched': len(index) - stat['未匹配'],
        'with_content': len(by_id),
        'coverage_pct': round((len(index) - stat['未匹配']) / len(index) * 100, 2),
        'match_types': dict(stat),
        'newly_added_app': changed_app,
    }

    # 写母本
    json.dump(by_id, open(OUT_FULL, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    # 写分片
    shards = collections.defaultdict(dict)
    for cid, v in by_id.items():
        shards[cid[0]][cid] = v
    # 先清空旧分片（避免扩容后 id 分布变化残留）
    for fp in glob.glob(os.path.join(APP_DIR, 'app_*.json')):
        os.remove(fp)
    total_shard = 0
    for k, part in sorted(shards.items()):
        fp = os.path.join(APP_DIR, 'app_%s.json' % k)
        json.dump(part, open(fp, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        total_shard += os.path.getsize(fp)
    manifest = {cid: cid[0] for cid in by_id}
    json.dump(manifest, open(os.path.join(APP_DIR, 'manifest.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, separators=(',', ':'))
    # 更新 index（hasApp）
    json.dump(index, open(INDEX, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    json.dump(report, open(REPORT, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

    print('\n', json.dumps(report, ensure_ascii=False, indent=2))
    print(f'分片 {len(shards)} 个，合计 {total_shard/1048576:.1f}MB')
    print(f'母本 {os.path.getsize(OUT_FULL)/1048576:.1f}MB')
    stamp = hashlib.md5(''.join(p['id'] for p in index[:8]).encode()).hexdigest()[:8]
    print('index stamp（应仍为 0ee3647f）:', stamp)

if __name__ == '__main__':
    main()
