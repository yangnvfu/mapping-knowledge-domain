# -*- coding: utf-8 -*-
"""试点：从古文岛（原古诗文网）抓取单首诗的赏析字段，产出结构化 JSON。

字段：原文 / 拼音（逐字，课本读音）/ 译文 / 注释 / 创作背景 / 赏析 / 简析 / 等。
关键点：完整全文内嵌在主页面 HTML 的隐藏 div（fanyiquanNNN / shangxiquanNNN）中；
        单独的 ajax 接口会对正文做同音字混淆（月→的、像→起），故只解析主页面。
用法：python tools/fetch_poem_appreciation.py
说明：仅做字段走通验证，尚未接入前端。数据版权归古诗文网，勿整库分发。
"""
import html
import json
import re
import urllib.request

BASE = "https://www.guwendao.net"
POEMS = [
    {"name": "静夜思", "author": "李白", "id": "c35a60c1a8e2"},
    {"name": "春望", "author": "杜甫", "id": "89d3a63c6d7f"},
]

TEXTS = {
    "静夜思": "床前明月光，疑是地上霜。举头望明月，低头思故乡。",
    "春望": "国破山河在，城春草木深。感时花溅泪，恨别鸟惊心。烽火连三月，家书抵万金。白头搔更短，浑欲不胜簪。",
}
PINYIN_FIX = {
    "静夜思": {},
    "春望": {"胜": "shèng"},  # 不胜簪：shèng
}
# 字段顺序（按古文岛展示习惯）
ORDER = ["译文及注释", "创作背景", "简析", "古今异义", "赏析", "鉴赏", "艺术特色", "版本说明", "评析"]


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    return urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")


def clean_text(s):
    s = re.sub(r"<br\s*/?>", "\n", s, flags=re.I)
    s = re.sub(r"</p>|</h\d>|<strong>|</strong>", "\n", s, flags=re.I)
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s).replace("\u3000", " ").replace("\xa0", " ")
    lines = [re.sub(r"[ \t]+", " ", ln).strip() for ln in s.split("\n")]
    return "\n".join(ln for ln in lines if ln)


def parse_hidden_div(src, div_id):
    """取 id=div_id 的隐藏 div 内容，返回清洗后的行列表。"""
    i = src.find(f'id="{div_id}"')
    if i < 0:
        return []
    start = src.find(">", i) + 1
    # 简单括号配对找结束 div
    depth, j = 1, start
    while j < len(src) and depth:
        m = re.search(r"<(/?)div\b", src[j:])
        if not m:
            break
        depth += -1 if m.group(1) else 1
        j += m.end()
    body = src[start : j - 5 if depth == 0 else j]
    return [ln for ln in clean_text(body).split("\n") if ln]


def get_pinyin(text, fix):
    from pypinyin import pinyin, Style

    out = []
    for ch in text:
        if "\u4e00" <= ch <= "\u9fff":
            py = fix.get(ch) or pinyin(ch, style=Style.TONE)[0][0]
            out.append({"zi": ch, "py": py})
        else:
            out.append({"zi": ch, "py": ""})
    return out


def fetch_poem(poem):
    src = fetch(f"{BASE}/shiwenv_{poem['id']}.aspx")
    blocks = {}

    def add(title, lines):
        if not lines:
            return
        t = title.strip()
        if not any(t == o or o in t for o in ORDER):
            return
        if t not in ORDER:
            t = next(o for o in ORDER if o in t or t in o)
        blocks.setdefault(t, [])
        for ln in lines:
            if ln.strip() != title.strip() and ln.strip() not in blocks[t]:
                blocks[t].append(ln.strip())

    # 1) 隐藏全文 div（译文及注释/赏析/鉴赏等长文本，未混淆）
    for div_id in re.findall(r'id="(fanyiquan\d+|shangxiquan\d+)"', src):
        lines = parse_hidden_div(src, div_id)
        if lines:
            add(lines[0], lines[1:])

    # 2) 页面主流程里的普通 contyishang 区块（创作背景/古今异义等短文本）
    for m in re.finditer(r'<h2[^>]*>\s*<span[^>]*>([^<]+)</span>', src):
        title = html.unescape(m.group(1)).strip()
        if title not in ORDER:
            continue
        # 从该 h2 往后找最近的一个完整 contyishang 的 </div></div>
        seg_start = m.end()
        end = src.find("</div></div>", seg_start)
        if end < 0:
            continue
        body = src[seg_start:end]
        lines = [ln for ln in clean_text(body).split("\n") if ln]
        add(title, lines)

    ordered = [{"title": t, "lines": blocks[t]} for t in ORDER if t in blocks]
    return {
        "name": poem["name"],
        "author": poem["author"],
        "dynasty": "唐",
        "source_url": f"{BASE}/shiwenv_{poem['id']}.aspx",
        "text": TEXTS[poem["name"]],
        "pinyin": get_pinyin(TEXTS[poem["name"]], PINYIN_FIX[poem["name"]]),
        "sections": ordered,
    }


if __name__ == "__main__":
    data = [fetch_poem(p) for p in POEMS]
    with open("tools/poem_appreciation_sample.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    for d in data:
        print(f"\n=== {d['name']}（{d['author']}）===")
        print("原文:", d["text"])
        print("拼音:", " ".join(x["py"] for x in d["pinyin"] if x["py"]))
        for sec in d["sections"]:
            body = " ".join(sec["lines"])
            print(f"  [{sec['title']}] {len(body)}字: {body[:70]}...")
    print("\n已写入 tools/poem_appreciation_sample.json")
