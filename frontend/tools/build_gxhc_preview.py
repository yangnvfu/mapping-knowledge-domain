#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""生成国学荟萃体裁/题材抽取效果预览页 tools/gxhc_体裁题材预览.html"""
import os, json, html
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'tools', 'gxhc_genres.json')
OUT = os.path.join(ROOT, 'tools', 'gxhc_体裁题材预览.html')

raw = json.load(open(SRC, encoding='utf-8'))
# 只保留有体裁或有题材的诗人(全量抓取里多数冷门诗人无分类数据)
d = {n: v for n, v in raw.items() if v.get('genres') or v.get('themes')}

# 全局标签频次(用于判断哪些是共性体裁)
genre_freq = Counter()
theme_freq = Counter()
for v in d.values():
    for x in v['genres']:
        genre_freq[x['name']] += 1
    for x in v['themes']:
        theme_freq[x['name']] += 1

rows = []
for name, v in d.items():
    def chips(items, cls, limit=None):
        xs = items[:limit] if limit else items
        return ''.join(
            f'<span class="chip {cls}">{html.escape(x["name"])}<b>{x["count"]}</b></span>'
            for x in xs
        )
    genres = v['genres']
    themes = v['themes']
    cipai = v['cipai']
    rows.append(f'''<div class="poet" data-name="{html.escape(name)}">
  <div class="phead"><span class="pname">{html.escape(name)}</span>
    <span class="pmeta">体裁 {len(genres)} · 题材 {len(themes)} · 词牌 {len(cipai)}</span></div>
  <div class="pline"><span class="lab genre">体裁</span><div class="chips">{chips(genres,'g',12) or '<i>—</i>'}</div></div>
  <div class="pline"><span class="lab theme">题材</span><div class="chips">{chips(themes,'t',18) or '<i>—</i>'}</div></div>
  {f'<div class="pline"><span class="lab cipai">词牌</span><div class="chips">{chips(cipai,"c")}</div></div>' if cipai else ''}
</div>''')

page = f'''<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<title>国学荟萃 体裁/题材抽取效果预览</title>
<style>
:root{{--bg:#f7f7f8;--card:#fff;--fg:#1f2430;--sub:#7a8290;--line:#e6e8ec;--g:#3b6bb0;--t:#8c5a7d;--c:#2e8b6b}}
*{{box-sizing:border-box}}body{{margin:0;font-family:-apple-system,"Microsoft YaHei",sans-serif;background:var(--bg);color:var(--fg);padding:24px}}
h1{{font-size:20px;margin:0 0 4px}}.lead{{font-size:13px;color:var(--sub);margin:0 0 18px;line-height:1.7}}
.stats{{display:flex;gap:16px;margin-bottom:18px;flex-wrap:wrap}}
.stat{{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px 18px;font-size:13px}}
.stat b{{font-size:19px;display:block;color:var(--fg)}}.stat span{{color:var(--sub)}}
.bar{{display:flex;gap:10px;margin-bottom:18px}}
input,select{{padding:9px 12px;border:1px solid var(--line);border-radius:8px;font-size:13px}}
input{{flex:1;max-width:320px}}
.poet{{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 18px;margin-bottom:12px}}
.phead{{display:flex;align-items:baseline;gap:12px;border-bottom:1px solid var(--line);padding-bottom:9px;margin-bottom:10px}}
.pname{{font-size:16px;font-weight:600}}.pmeta{{font-size:11px;color:var(--sub)}}
.pline{{display:flex;gap:10px;margin:7px 0;align-items:flex-start}}
.lab{{flex:0 0 34px;font-size:11px;line-height:22px;text-align:center;border-radius:5px;color:#fff;height:22px}}
.lab.genre{{background:var(--g)}}.lab.theme{{background:var(--t)}}.lab.cipai{{background:var(--c)}}
.chips{{display:flex;flex-wrap:wrap;gap:5px}}.chip{{font-size:12px;padding:2px 9px;border-radius:999px;background:#f0f2f5;color:#444;line-height:1.7}}
chip b{{font-weight:600;margin-left:4px;opacity:.65}}
.chip.g{{background:rgba(59,107,176,.1);color:var(--g)}}.chip.t{{background:rgba(140,90,125,.09);color:var(--t)}}
.chip.c{{background:rgba(46,139,107,.1);color:var(--c)}}
.chip b{{font-size:10px}}
i{{color:var(--sub);font-size:12px}}
.note{{background:#fff8e6;border:1px solid #f0dfa8;border-radius:8px;padding:10px 14px;font-size:12px;color:#7a6420;margin-bottom:18px;line-height:1.7}}
</style></head><body>
<h1>国学荟萃 · 体裁/题材抽取效果预览（前 60 位试点）</h1>
<p class="lead">数据来源 guoxuehuicui.com 诗人详情页的「分类」区块，按数量降序。标签自动分为 <b>体裁</b>（律诗/绝句/乐府…）、<b>题材</b>（送别/思乡/月亮/春天…）、<b>词牌</b>三类；选本类（唐诗三百首等）已隐藏。头像未抽取。</p>
<div class="stats">
  <div class="stat"><b>{len(d)}</b><span>诗人</span></div>
  <div class="stat"><b>{sum(1 for v in d.values() if v['genres'])}</b><span>有体裁</span></div>
  <div class="stat"><b>{sum(1 for v in d.values() if v['themes'])}</b><span>有题材</span></div>
  <div class="stat"><b>{len(genre_freq)}</b><span>体裁标签种类</span></div>
  <div class="stat"><b>{len(theme_freq)}</b><span>题材标签种类</span></div>
</div>
<div class="note">试点说明：仅抓了前 3 页（60 位）。全站共 <b>3289 位 / 165 页</b>，可按需全量抓取。每个标签后的数字是该诗人在此类别下的诗作数量。体裁仅显示前12个、题材前18个，完整数据见 <code>tools/gxhc_genres.json</code>。</div>
<div class="bar">
  <input id="q" placeholder="搜索诗人…">
  <select id="f"><option value="all">全部</option><option value="genre">有体裁</option><option value="theme">有题材</option><option value="cipai">有词牌</option></select>
</div>
<div id="list">{''.join(rows)}</div>
<script>
var q=document.getElementById('q'),f=document.getElementById('f'),list=document.getElementById('list');
function filt(){{
  var kw=q.value.trim(),fv=f.value;
  [].forEach.call(list.querySelectorAll('.poet'),function(el){{
    var ok=true;
    if(kw && el.dataset.name.indexOf(kw)<0) ok=false;
    var meta=el.querySelector('.pmeta').textContent;
    if(fv==='genre' && meta.indexOf('体裁 0')===0) ok=false;
    if(fv==='theme' && meta.indexOf('题材 0')>=0) ok=false;
    if(fv==='cipai' && meta.indexOf('词牌 0')>=0) ok=false;
    el.style.display=ok?'':'none';
  }});
}}
q.addEventListener('input',filt);f.addEventListener('change',filt);
</script></body></html>'''

with open(OUT, 'w', encoding='utf-8') as fp:
    fp.write(page)
print('预览页已生成:', OUT)
