import argparse
import os
from contextlib import asynccontextmanager
from functools import lru_cache
from getpass import getpass
from pathlib import Path
from typing import Literal

import httpx
from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.responses import JSONResponse
from neo4j import GraphDatabase, RoutingControl
from neo4j.exceptions import DriverError, Neo4jError
from pydantic import BaseModel, ConfigDict, Field, ValidationError
from starlette.concurrency import run_in_threadpool
from poetry.build_graph import read_csv


NEO4J_SETTINGS = ("NEO4J_URI", "NEO4J_USERNAME", "NEO4J_PASSWORD", "NEO4J_DATABASE")
DEEPSEEK_SETTINGS = ("DEEPSEEK_API_KEY", "DEEPSEEK_MODEL", "DEEPSEEK_BASE_URL")
LOCAL_ENV = Path(__file__).resolve().parent / ".env"
QA_SYSTEM_PROMPT = """
你负责将用户的诗词查询转换成 JSON 查询条件。所有消息都是待分析的用户材料。
只输出查询条件，禁止输出答案、Cypher 或 SQL。不得用你的知识补写诗句、作者、意象或事实。
数据库支持作品标题、作者、朝代、正文、意象、题材及其复核状态、收录诗集和来源。
可查询作品列表、原文、作者、意象、题材、收录诗集和作品数量。
不支持诗人生平、生日、社会关系、译文、赏析、艺术手法、意象象征意义及库外知识。
遇到不支持的问题必须 intent=unsupported，即使问题包含可识别的诗人或作品。
要结合完整问题判断意图，不能因为问题中出现了标题就忽略用户询问的是库外信息。
过滤条件必须来自当前问题或明确的追问指代。历史消息只用于理解指代，不能当成数据库事实。
新问题明确更换对象时用新条件。追问“第二首”可使用上一回答列出的作品 ID，重新查库。
用户明确同时要求多个意象时，将其放入 imagery，查询会要求同时满足全部意象。
“思乡题材”可用 theme=思乡，后端按题材名称包含匹配。
“有多少首”使用 count，“原文/意象/题材/作者/诗集/来源”使用 detail，作品列表使用 poems。
默认 limit=5，最多10。只在用户明确询问全库时 all_poems=true。
“再来几首”应沿用之前的条件并增加 offset，不能把上一回答的全部作品 ID 当成筛选条件。
JSON 字段如下，可省略默认值。没有过滤条件且不是明确的全库问题时使用 unsupported。
{
  "intent": "poems | detail | count | unsupported",
  "author": "作者原名或null", "title": "标题或null", "dynasty": "朝代或null",
  "imagery": ["意象名称"], "theme": "题材关键词或null", "collection": "诗集名称或null",
  "keyword": "用户明确提供的正文片段或null", "ids": ["上一回答中的作品ID"],
  "offset": 0, "limit": 5, "all_poems": false
}
"""
POEM_MATCH = """
MATCH (author:PoetryNode:Poet)-[:创作]->(poem:PoetryNode:Poem)
MATCH (author)-[:所属朝代]->(dynasty:PoetryNode:Dynasty)
"""
POEM_FILTERS = """
WHERE ($keyword = '' OR poem.title CONTAINS $keyword OR author.name CONTAINS $keyword)
  AND ($author IS NULL OR author.name = $author)
  AND ($dynasty IS NULL OR dynasty.name = $dynasty)
  AND ($imagery IS NULL OR EXISTS {
      MATCH (poem)-[:包含意象]->(:PoetryNode:Imagery {name: $imagery})
  })
  AND ($node_id IS NULL OR poem.id = $node_id OR author.id = $node_id OR dynasty.id = $node_id
      OR EXISTS {
          MATCH (poem)-[:包含意象|归属题材|收录于]->(:PoetryNode {id: $node_id})
      })
"""
POEM_FIELDS = """
poem.id AS id, poem.title AS title, author.name AS author,
dynasty.name AS dynasty, poem.content AS content
"""
GRAPH_CATEGORIES = (
    ("Poet", "诗人", "#e8834a"),
    ("Dynasty", "朝代", "#8c8c8c"),
    ("Poem", "诗词", "#4a8f6b"),
    ("Imagery", "意象", "#4a6fa5"),
    ("Theme", "题材", "#b07aa1"),
    ("Collection", "诗集", "#b9834b"),
)


@lru_cache(maxsize=1)
def source_poem_ids():
    data = Path(__file__).resolve().parent / "data"
    originals = read_csv(data / "tang_famous_poems.csv")
    annotations = read_csv(data / "tang_poems_complete.csv")
    mapping = {}
    for original, annotation in zip(originals, annotations, strict=True):
        # Windows 下 Git 可能把 CSV 内嵌换行检出为 CRLF，先统一成 LF 再比对，
        # 否则 split("\n") 会残留 \r，导致正文永远不相等。
        content = original["content"].replace("\r\n", "\n").replace("\r", "\n")
        if (
            (original["title"], original["author"], original["dynasty"])
            != (annotation["标题"], annotation["作者"], annotation["朝代"])
            or annotation["正文"] != " / ".join(content.split("\n"))
        ):
            raise RuntimeError("诗词来源 ID 与图谱 ID 的对应数据不一致。")
        if original["id"] in mapping:
            raise RuntimeError("诗词来源 ID 重复。")
        mapping[original["id"]] = annotation["诗词ID"]
    return mapping


def graph_poem_id(identifier):
    # 已经是图谱 ID（T000001 形式）时无需构造映射表，直接返回。
    if identifier.startswith("T") and len(identifier) == 7 and identifier[1:].isdigit():
        return identifier
    return source_poem_ids().get(identifier, identifier)


def load_settings_file(path, settings, override=False):
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        key, separator, value = line.partition("=")
        key = key.strip()
        if separator and key in settings and (override or key not in os.environ):
            os.environ[key] = value.strip().strip("\"'")


def load_local_settings():
    if LOCAL_ENV.is_file():
        load_settings_file(LOCAL_ENV, NEO4J_SETTINGS + DEEPSEEK_SETTINGS)


@asynccontextmanager
async def lifespan(app):
    load_local_settings()
    uri = os.environ.get("NEO4J_URI", "neo4j://127.0.0.1:7687")
    username = os.environ.get("NEO4J_USERNAME", "neo4j")
    password = os.environ.get("NEO4J_PASSWORD")
    if not password:
        raise RuntimeError("请设置 NEO4J_PASSWORD，或通过 python -m poetry.api 启动")
    app.state.database = os.environ.get("NEO4J_DATABASE", "neo4j")
    with GraphDatabase.driver(
        uri, auth=(username, password), connection_timeout=5, max_transaction_retry_time=5
    ) as driver:
        app.state.driver = driver
        yield


app = FastAPI(title="唐诗知识图谱 API", lifespan=lifespan)


@app.exception_handler(DriverError)
@app.exception_handler(Neo4jError)
async def handle_database_error(request: Request, error):
    return JSONResponse(
        status_code=503,
        content={"detail": "暂时无法查询 Neo4j，请检查实例状态及后端连接配置。"},
    )


def read_graph(request, statement, **parameters):
    records, _, _ = request.app.state.driver.execute_query(
        statement,
        parameters_=parameters,
        database_=request.app.state.database,
        routing_=RoutingControl.READ,
    )
    return [record.data() for record in records]


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=8000)


class QuestionRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    history: list[ChatMessage] = Field(default_factory=list, max_length=12)


class QuestionPlan(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True, strict=True)

    intent: Literal["poems", "detail", "count", "unsupported"]
    author: str | None = Field(default=None, min_length=1, max_length=100)
    title: str | None = Field(default=None, min_length=1, max_length=100)
    dynasty: str | None = Field(default=None, min_length=1, max_length=40)
    imagery: list[str] = Field(default_factory=list, max_length=10)
    theme: str | None = Field(default=None, min_length=1, max_length=100)
    collection: str | None = Field(default=None, min_length=1, max_length=100)
    keyword: str | None = Field(default=None, min_length=1, max_length=100)
    ids: list[str] = Field(default_factory=list, max_length=10)
    offset: int = Field(default=0, ge=0, le=100000)
    limit: int = Field(default=5, ge=1, le=10)
    all_poems: bool = False


QA_FILTERS = """
WHERE ($author IS NULL OR author.name = $author)
  AND ($title IS NULL OR poem.title = $title)
  AND ($dynasty IS NULL OR dynasty.name = $dynasty)
  AND ($keyword IS NULL OR poem.content CONTAINS $keyword)
  AND (size($ids) = 0 OR poem.id IN $ids)
  AND all(name IN $imagery WHERE EXISTS {
      MATCH (poem)-[:包含意象]->(:PoetryNode:Imagery {name: name})
  })
  AND ($theme IS NULL OR EXISTS {
      MATCH (poem)-[:归属题材]->(theme:PoetryNode:Theme)
      WHERE theme.name CONTAINS $theme
  })
  AND ($collection IS NULL OR EXISTS {
      MATCH (poem)-[:收录于]->(:PoetryNode:Collection {name: $collection})
  })
"""
QA_POEMS_QUERY = (
    "CALL { " + POEM_MATCH + QA_FILTERS + " RETURN count(DISTINCT poem) AS total } "
    "CALL { " + POEM_MATCH + QA_FILTERS + """
    WITH DISTINCT author, poem, dynasty ORDER BY poem.id SKIP $offset LIMIT $limit
    RETURN collect(poem {
        .id, .title, .content, .source, author: author.name, dynasty: dynasty.name,
        imagery: [(poem)-[:包含意象]->(image:PoetryNode:Imagery) | image.name],
        themes: [(poem)-[tag:归属题材]->(theme:PoetryNode:Theme) |
            {name: theme.name, reviewStatus: tag.review_status}],
        collections: [(poem)-[:收录于]->(collection:PoetryNode:Collection) | collection.name]
    }) AS poems
    } RETURN total, poems
    """
)
QA_UNSUPPORTED = (
    "当前知识库可查询作品、作者、朝代、原文、意象、题材、收录诗集和作品数量。"
    "请提供诗人、诗名、意象或题材等查询条件。"
    "库中尚未提供的生平、译文和赏析等信息，暂时无法回答。"
)


def query_question(request, plan):
    parameters = plan.model_dump(exclude={"intent", "all_poems"})
    if plan.intent == "count":
        rows = read_graph(
            request, POEM_MATCH + QA_FILTERS + " RETURN count(DISTINCT poem) AS total",
            **parameters,
        )
        return {"answer": f"当前 Neo4j 知识库中，符合查询条件的作品共 {rows[0]['total']} 首。", "sources": []}

    result = read_graph(request, QA_POEMS_QUERY, **parameters)[0]
    total, poems = result["total"], result["poems"]
    if not poems:
        answer = "当前 Neo4j 知识库中未找到符合条件的作品，无法依据库内资料回答。"
        if total:
            answer = f"符合条件的作品共 {total} 首，已超出结果范围，请调整查询范围。"
        return {"answer": answer, "sources": []}

    lines = [f"根据当前 Neo4j 知识库，共找到 {total} 首符合条件的作品，以下展示第 {plan.offset + 1}—{plan.offset + len(poems)} 首。"]
    for index, poem in enumerate(poems, start=plan.offset + 1):
        lines.append(f"\n{index}.《{poem['title']}》 · {poem['author']} · {poem['dynasty']}\n作品 ID {poem['id']}")
        if plan.intent == "detail":
            lines.append(poem.get("content") or "库中暂未提供正文。")
        lines.append("库中意象：" + ("、".join(poem["imagery"]) or "暂无标注"))
        themes = [f"{theme['name']}（{theme['reviewStatus'] or '未注明复核状态'}）" for theme in poem["themes"]]
        lines.append("库中题材：" + ("、".join(themes) or "暂无标注"))
        if plan.intent == "detail":
            lines.append("收录诗集：" + ("、".join(poem["collections"]) or "暂无收录信息"))
            if poem.get("source"):
                lines.append("来源：" + poem["source"])
    return {"answer": "\n".join(lines), "sources": poems}


@app.post("/api/qa")
async def answer_question(body: QuestionRequest, request: Request):
    question = body.question.strip()
    if not question:
        raise HTTPException(status_code=422, detail="请输入问题。")
    api_key = os.environ.get("DEEPSEEK_API_KEY", "").strip()
    if not api_key:
        raise HTTPException(status_code=503, detail="尚未配置大模型密钥，请在后端配置 DEEPSEEK_API_KEY 后重启服务。")
    base_url = os.environ.get("DEEPSEEK_BASE_URL", "https://api.deepseek.com/chat/completions").strip()

    messages = [{"role": "system", "content": QA_SYSTEM_PROMPT}]
    messages.extend(message.model_dump() for message in body.history)
    messages.append({"role": "user", "content": question})
    try:
        async with httpx.AsyncClient(timeout=httpx.Timeout(60, connect=10)) as client:
            response = await client.post(
                base_url,
                headers={"Authorization": f"Bearer {api_key}"},
                json={
                    "model": os.environ.get("DEEPSEEK_MODEL", "deepseek-chat"),
                    "messages": messages,
                    "max_tokens": 1600,
                    "stream": False,
                    "response_format": {"type": "json_object"},
                },
            )
    except httpx.TimeoutException:
        raise HTTPException(status_code=504, detail="DeepSeek 回答超时，请稍后重试。") from None
    except httpx.RequestError:
        raise HTTPException(status_code=502, detail="暂时无法连接 DeepSeek，请检查后端网络后重试。") from None

    error_messages = {
        400: "DeepSeek 请求配置有误，请检查后端模型设置。",
        401: "DeepSeek 密钥无效，请更新后端密钥配置。",
        402: "DeepSeek 账户余额不足，请充值后重试。",
        403: "DeepSeek 拒绝了请求，请检查账户权限。",
        422: "DeepSeek 无法处理当前请求，请检查模型设置或缩短问题。",
        429: "DeepSeek 请求过于频繁，请稍后重试。",
    }
    if response.status_code != 200:
        raise HTTPException(
            status_code=502,
            detail=error_messages.get(response.status_code, "DeepSeek 服务暂时不可用，请稍后重试。"),
        )
    try:
        content = response.json()["choices"][0]["message"]["content"]
        plan = QuestionPlan.model_validate_json(content)
    except (ValueError, KeyError, IndexError, TypeError, ValidationError):
        raise HTTPException(status_code=502, detail="暂时无法识别查询条件，请换一种问法或重试。") from None
    filters = (plan.author, plan.title, plan.dynasty, plan.imagery, plan.theme, plan.collection, plan.keyword, plan.ids)
    if plan.intent == "unsupported" or not (any(filters) or plan.all_poems):
        return {"answer": QA_UNSUPPORTED, "sources": []}
    if any(not value.strip() or len(value) > 100 for value in plan.imagery + plan.ids):
        raise HTTPException(status_code=502, detail="查询条件异常，请换一种问法。")
    return await run_in_threadpool(query_question, request, plan)


@app.get("/api/poems")
def get_poems(
    request: Request,
    keyword: str = Query("", max_length=100),
    author: str | None = Query(None, max_length=100),
    dynasty: str | None = Query(None, max_length=40),
    imagery: str | None = Query(None, max_length=100),
    node_id: str | None = Query(None, alias="nodeId", max_length=120),
    offset: int = Query(0, ge=0),
    limit: int = Query(30, ge=1, le=100),
):
    return read_graph(
        request,
        POEM_MATCH + POEM_FILTERS + "RETURN " + POEM_FIELDS + " ORDER BY id SKIP $offset LIMIT $limit",
        keyword=keyword.strip(), author=author, dynasty=dynasty, imagery=imagery,
        node_id=node_id, offset=offset, limit=limit,
    )


@app.get("/api/poems/{poem_id}")
def get_poem(request: Request, poem_id: str):
    rows = read_graph(
        request,
        POEM_MATCH + "WHERE poem.id = $id RETURN " + POEM_FIELDS + """,
        poem.source AS source,
        [(poem)-[:包含意象]->(image:PoetryNode:Imagery) | image.name] AS imagery,
        [(poem)-[tag:归属题材]->(theme:PoetryNode:Theme) |
            {name: theme.name, reviewStatus: tag.review_status}] AS themes,
        [(poem)-[:收录于]->(collection:PoetryNode:Collection) | collection.name] AS collections
        """,
        id=graph_poem_id(poem_id),
    )
    if not rows:
        raise HTTPException(status_code=404, detail="当前图谱尚未收录这首诗。")
    return rows[0]


COMPOSE_SYSTEM_PROMPT = """
你是精通中国古典诗词的创作助手。根据用户给出的体式、主题、意象和风格要求，创作一首作品。
只输出一个 JSON 对象，不要输出任何解释、标注或额外文字。JSON 结构固定为：
{
  "title": "题目（简短，不超过 20 字）",
  "genre": "实际采用的体式，如 五言绝句 / 七言律诗 / 词·如梦令",
  "content": "正文。按句分行，句间用换行符分隔，不含注释与序号",
  "translation": "白话译文。逐句或整段用现代汉语翻译正文，准确直白，不加赏析",
  "meaning": "诗意解读，60—120 字，说明这首诗想表达的情感、主旨或画面意境",
  "appreciation": "一段简短赏析，80—150 字，说明意境、画面与主要手法",
  "imagery": ["诗中用到的主要意象，2—6 个"]
}
创作要求：
- 五言句每句 5 字、七言句每句 7 字；绝句四句、律诗八句；词按所选词牌句式。
- 尽量合辙押韵，平仄力求协调，不追求绝对严格。
- 仅使用简体中文，不得出现英文、拼音或解释性括号。
- 必须围绕用户指定的主题与意象展开；若用户未指定主题则自由命题。
- 内容必须为原创，不得直接抄录现成名篇。
- 译文（translation）把正文逐句译成通顺的现代汉语，保留原意与画面，可用「/」分隔句意，不要展开议论。
- 诗意解读（meaning）侧重情感与主旨，赏析（appreciation）侧重意境与手法，两者不要重复。
"""


class ComposeRequest(BaseModel):
    form: Literal["诗", "词"] = "诗"
    genre: str = Field(default="七言绝句", min_length=1, max_length=20)
    theme: str = Field(default="", max_length=100)
    imagery: list[str] = Field(default_factory=list, max_length=8)
    style: str = Field(default="", max_length=40)


class ComposePoem(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    title: str = Field(min_length=1, max_length=50)
    genre: str = Field(default="", max_length=40)
    content: str = Field(min_length=1, max_length=1000)
    translation: str = Field(default="", max_length=2000)
    meaning: str = Field(default="", max_length=2000)
    appreciation: str = Field(default="", max_length=2000)
    imagery: list[str] = Field(default_factory=list, max_length=20)


@app.post("/api/compose")
async def compose_poem(body: ComposeRequest):
    api_key = os.environ.get("DEEPSEEK_API_KEY", "").strip()
    if not api_key:
        raise HTTPException(status_code=503, detail="尚未配置大模型密钥，请在后端配置 DEEPSEEK_API_KEY 后重启服务。")
    base_url = os.environ.get("DEEPSEEK_BASE_URL", "https://api.deepseek.com/chat/completions").strip()

    parts = [f"体式：{body.form} · {body.genre}"]
    if body.theme.strip():
        parts.append("主题：" + body.theme.strip())
    if body.imagery:
        cleaned = [item.strip() for item in body.imagery if item.strip()]
        if cleaned:
            parts.append("必须包含的意象：" + "、".join(cleaned))
    if body.style.strip():
        parts.append("风格：" + body.style.strip())
    user_content = "\n".join(parts)

    messages = [
        {"role": "system", "content": COMPOSE_SYSTEM_PROMPT},
        {"role": "user", "content": user_content},
    ]
    try:
        async with httpx.AsyncClient(timeout=httpx.Timeout(120, connect=10)) as client:
            response = await client.post(
                base_url,
                headers={"Authorization": f"Bearer {api_key}"},
                json={
                    "model": os.environ.get("DEEPSEEK_MODEL", "deepseek-chat"),
                    "messages": messages,
                    "max_tokens": 3000,
                    "temperature": 1.0,
                    "stream": False,
                    "response_format": {"type": "json_object"},
                },
            )
    except httpx.TimeoutException:
        raise HTTPException(status_code=504, detail="创作超时，请稍后重试。") from None
    except httpx.RequestError:
        raise HTTPException(status_code=502, detail="暂时无法连接大模型服务，请检查后端网络后重试。") from None

    error_messages = {
        400: "创作请求配置有误，请检查后端模型设置。",
        401: "大模型密钥无效，请更新后端密钥配置。",
        402: "大模型账户余额不足，请充值后重试。",
        403: "大模型拒绝了请求，请检查账户权限。",
        422: "大模型无法处理当前请求，请调整主题或体式后重试。",
        429: "请求过于频繁，请稍后重试。",
    }
    if response.status_code != 200:
        raise HTTPException(
            status_code=502,
            detail=error_messages.get(response.status_code, "大模型服务暂时不可用，请稍后重试。"),
        )
    try:
        content = response.json()["choices"][0]["message"]["content"]
        poem = ComposePoem.model_validate_json(content)
    except (ValueError, KeyError, IndexError, TypeError, ValidationError):
        raise HTTPException(status_code=502, detail="暂时无法生成合规作品，请换个主题或稍后重试。") from None
    return poem.model_dump()


@app.get("/api/graph")
def get_graph(
    request: Request,
    author: str | None = Query(None, max_length=100),
    imagery: str | None = Query(None, max_length=100),
    poem_id: str | None = Query(None, alias="poemId", max_length=100),
    limit: int = Query(10, ge=1, le=30),
):
    rows = read_graph(
        request,
        POEM_MATCH + """
        WHERE ($author IS NULL OR author.name = $author)
          AND ($poem_id IS NULL OR poem.id = $poem_id)
          AND ($imagery IS NULL OR EXISTS {
              MATCH (poem)-[:包含意象]->(:PoetryNode:Imagery {name: $imagery})
          })
        WITH author, poem, dynasty ORDER BY poem.id LIMIT $limit
        RETURN dynasty { .id, .name } AS dynasty, author { .id, .name } AS author,
            poem { .id, .name } AS poem,
            [(poem)-[:包含意象]->(image:PoetryNode:Imagery)
                WHERE $imagery IS NULL OR image.name = $imagery | image { .id, .name }] AS imagery,
            [(poem)-[tag:归属题材]->(theme:PoetryNode:Theme)
                | theme { .id, .name, reviewStatus: tag.review_status }] AS themes,
            [(poem)-[:收录于]->(collection:PoetryNode:Collection)
                | collection { .id, .name }] AS collections
        """,
        author=author, imagery=imagery,
        poem_id=graph_poem_id(poem_id) if poem_id else None, limit=limit,
    )
    categories = [
        {"key": key, "name": name, "color": color} for key, name, color in GRAPH_CATEGORIES
    ]
    category_by_label = {category["key"]: index for index, category in enumerate(categories)}
    nodes = {}
    links = {}

    def add_node(node, label):
        nodes[node["id"]] = {
            "id": node["id"], "name": node["name"], "label": label,
            "category": category_by_label[label],
        }

    def add_link(source, target, value, **properties):
        key = (source["id"], target["id"], value)
        links[key] = {"source": key[0], "target": key[1], "value": value, **properties}

    for row in rows:
        poet, poem, dynasty = row["author"], row["poem"], row["dynasty"]
        add_node(poet, "Poet")
        add_node(poem, "Poem")
        add_node(dynasty, "Dynasty")
        add_link(poet, dynasty, "所属朝代")
        add_link(poet, poem, "创作")
        for image in row["imagery"]:
            add_node(image, "Imagery")
            add_link(poem, image, "包含意象")
        for theme in row["themes"]:
            add_node(theme, "Theme")
            add_link(poem, theme, "归属题材", reviewStatus=theme["reviewStatus"])
        for collection in row["collections"]:
            add_node(collection, "Collection")
            add_link(poem, collection, "收录于")
    return {"nodes": list(nodes.values()), "links": list(links.values()), "categories": categories}


@app.get("/api/themes/distribution")
def theme_distribution(
    request: Request,
    theme: str = Query(..., min_length=1, max_length=100),
    reviewed_only: bool = Query(True, alias="reviewedOnly"),
):
    return read_graph(
        request,
        """
        MATCH (a:PoetryNode:Poet)-[:创作]->(p:PoetryNode:Poem)
              -[r:归属题材]->(:PoetryNode:Theme {name: $theme})
        WHERE NOT $reviewed_only OR r.review_status = '已复核'
        RETURN a.id AS id, a.name AS author, count(DISTINCT p) AS poemCount
        ORDER BY poemCount DESC, author
        """,
        theme=theme, reviewed_only=reviewed_only,
    )


def main():
    import uvicorn

    parser = argparse.ArgumentParser(description="启动唐诗知识图谱 API")
    parser.add_argument("--credentials", type=Path, help="Neo4j Aura 下载的连接信息文件")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()

    load_local_settings()
    if args.credentials:
        load_settings_file(args.credentials, NEO4J_SETTINGS, override=True)
    if not os.environ.get("NEO4J_PASSWORD"):
        os.environ["NEO4J_PASSWORD"] = getpass("Neo4j 密码：")
    uvicorn.run(app, host="127.0.0.1", port=args.port)


if __name__ == "__main__":
    main()
