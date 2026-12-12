import argparse
import base64
import csv
import json
import os
from collections import Counter, defaultdict
from functools import partial
from getpass import getpass
from itertools import islice
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET


PROJECT = Path(__file__).resolve().parent
NODE_LABELS = {"朝代": "Dynasty", "诗人": "Poet", "诗": "Poem", "意象": "Imagery"}
EDGE_TYPES = {
    "所属朝代": ("Poet", "Dynasty"),
    "创作": ("Poet", "Poem"),
    "包含意象": ("Poem", "Imagery"),
    "归属题材": ("Poem", "Theme"),
    "收录于": ("Poem", "Collection"),
}


def read_csv(path):
    with path.open(encoding="utf-8-sig", newline="") as file:
        return list(csv.DictReader(file))


def build_graph(data_dir):
    nodes = {}
    for row in read_csv(data_dir / "node.csv"):
        node_id = row["id"]
        if node_id in nodes:
            raise ValueError(f"重复的节点 ID：{node_id}")
        label = NODE_LABELS[row["type"]]
        properties = {"name": row["name"]}
        if label == "Poem":
            properties["title"] = row["name"]
        nodes[node_id] = (label, properties)

    edges = {}
    for row in read_csv(data_dir / "relation.csv"):
        key = (row["subject_id"], row["predicate"], row["object_id"])
        if key in edges:
            raise ValueError(f"重复的关系：{key}")
        edges[key] = {}

    annotations = read_csv(data_dir / "tang_poems_complete.csv")
    raw_poems = read_csv(data_dir / "tang_famous_poems.csv")
    matched = set()
    skipped = []
    for annotation, raw in zip(annotations, raw_poems, strict=True):
        poem_id = annotation["诗词ID"]
        if poem_id in matched:
            raise ValueError(f"重复的诗词标注 ID：{poem_id}")
        matched.add(poem_id)
        raw_content = raw["content"]
        if (
            annotation["作者"] != raw["author"]
            or annotation["标题"] != raw["title"]
            or annotation["朝代"] != raw["dynasty"]
            or annotation["正文"] != " / ".join(raw_content.split("\n"))
            or annotation["来源"].rsplit("/", 1)[-1] != raw["source_file"].rsplit("/", 1)[-1]
        ):
            raise ValueError(f"两张诗词表的记录无法对应：{poem_id}")
        if poem_id not in nodes:
            skipped.append(poem_id)
            continue
        label, properties = nodes[poem_id]
        if label != "Poem" or properties["title"] != raw["title"]:
            raise ValueError(f"诗词标注与节点表不一致：{poem_id}")
        properties.update(content=raw_content, source=annotation["来源"])

        theme = annotation["题材"].strip()
        if theme:
            theme_id = f"theme:{theme}"
            nodes.setdefault(theme_id, ("Theme", {"name": theme}))
            edges[poem_id, "归属题材", theme_id] = {"review_status": annotation["题材状态"]}

        collection = raw["collection"].strip()
        if collection:
            collection_id = f"collection:{collection}"
            nodes.setdefault(collection_id, ("Collection", {"name": collection}))
            edges[poem_id, "收录于", collection_id] = {}

    missing = {node_id for node_id, (label, _) in nodes.items() if label == "Poem"} - matched
    if missing:
        raise ValueError(f"诗节点缺少对应的诗词记录：{', '.join(sorted(missing))}")
    for subject, relation, target in edges:
        if subject not in nodes or target not in nodes:
            raise ValueError(f"关系端点不存在：{subject} / {relation} / {target}")
        if (nodes[subject][0], nodes[target][0]) != EDGE_TYPES[relation]:
            raise ValueError(f"关系端点类型不符：{subject} / {relation} / {target}")
    return nodes, edges, skipped


def write_graphml(path, nodes, edges):
    root = ET.Element("graphml", xmlns="http://graphml.graphdrawing.org/xmlns")
    for scope, keys in (
        ("node", ("kind", "label", "title", "content", "source")),
        ("edge", ("relation", "review_status")),
    ):
        for key in keys:
            ET.SubElement(root, "key", id=key, attrib={
                "for": scope, "attr.name": key, "attr.type": "string"
            })

    graph = ET.SubElement(root, "graph", id="poetry", edgedefault="directed")
    for node_id, (label, properties) in nodes.items():
        node = ET.SubElement(graph, "node", id=node_id)
        ET.SubElement(node, "data", key="kind").text = label
        for key, value in properties.items():
            ET.SubElement(node, "data", key="label" if key == "name" else key).text = value
    for number, ((subject, relation, target), properties) in enumerate(edges.items(), 1):
        edge = ET.SubElement(graph, "edge", id=f"e{number}", source=subject, target=target)
        ET.SubElement(edge, "data", key="relation").text = relation
        for key, value in properties.items():
            ET.SubElement(edge, "data", key=key).text = value

    with path.open("wb") as file:
        ET.ElementTree(root).write(file, encoding="utf-8", xml_declaration=True)


def query_neo4j(endpoint, authorization, statement, parameters=None):
    request = Request(
        endpoint,
        data=json.dumps({"statement": statement, "parameters": parameters or {}}).encode("utf-8"),
        headers={
            "Authorization": authorization,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
    )
    try:
        with urlopen(request, timeout=60) as response:
            result = json.load(response)
    except HTTPError as error:
        details = error.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Neo4j HTTP {error.code}：{details}") from error
    if result.get("errors"):
        raise RuntimeError(f"Neo4j 查询失败：{result['errors']}")
    return result.get("data", {}).get("values", [])


def load_neo4j(run_query, nodes, edges):
    run_query("""
        CREATE CONSTRAINT poetry_node_id IF NOT EXISTS
        FOR (n:PoetryNode) REQUIRE n.id IS UNIQUE
    """)
    for label in ("Poet", "Poem", "Imagery", "Theme", "Collection"):
        key = "title" if label == "Poem" else "name"
        run_query(f"""
            CREATE INDEX poetry_{label.lower()}_{key} IF NOT EXISTS
            FOR (n:{label}) ON (n.{key})
        """)

    grouped_nodes = defaultdict(list)
    for node_id, (label, properties) in nodes.items():
        grouped_nodes[label].append({"id": node_id, "properties": properties})
    for label, rows in grouped_nodes.items():
        pending = iter(rows)
        while batch := list(islice(pending, 1000)):
            run_query(f"""
                UNWIND $rows AS row
                MERGE (node:PoetryNode {{id: row.id}})
                SET node:{label}, node += row.properties
            """, {"rows": batch})

    grouped_edges = defaultdict(list)
    for (subject, relation, target), properties in edges.items():
        grouped_edges[relation].append({
            "subject": subject, "target": target, "properties": properties
        })
    for relation, rows in grouped_edges.items():
        pending = iter(rows)
        while batch := list(islice(pending, 1000)):
            values = run_query(f"""
                UNWIND $rows AS row
                MATCH (subject:PoetryNode {{id: row.subject}})
                MATCH (target:PoetryNode {{id: row.target}})
                MERGE (subject)-[edge:`{relation}`]->(target)
                SET edge += row.properties
                RETURN count(edge) AS imported
            """, {"rows": batch})
            if values != [[len(batch)]]:
                raise RuntimeError(f"关系入库数与批次大小不符：{relation}，{values}")
        print(f"已导入「{relation}」关系 {len(rows):,} 条", flush=True)


def import_neo4j(url, database, user, password, nodes, edges):
    endpoint = f"{url.rstrip('/')}/db/{quote(database, safe='')}/query/v2"
    credentials = base64.b64encode(f"{user}:{password}".encode()).decode("ascii")
    load_neo4j(partial(query_neo4j, endpoint, f"Basic {credentials}"), nodes, edges)


def import_neo4j_bolt(uri, database, user, password, nodes, edges):
    try:
        from neo4j import GraphDatabase
        from neo4j.exceptions import DriverError, Neo4jError
    except ImportError as error:
        raise RuntimeError("请先运行 python -m pip install neo4j 安装 Neo4j 驱动") from error

    try:
        with GraphDatabase.driver(uri, auth=(user, password)) as driver:
            def run_query(statement, parameters=None):
                records, _, _ = driver.execute_query(
                    statement, parameters_=parameters, database_=database
                )
                return [record.values() for record in records]

            run_query("RETURN 1")
            print(f"已连接 Neo4j 数据库 {database}，正在导入", flush=True)
            load_neo4j(run_query, nodes, edges)
    except (DriverError, Neo4jError) as error:
        raise RuntimeError(f"Neo4j Bolt 导入失败：{error}") from error


def main():
    parser = argparse.ArgumentParser(description="构建唐诗知识图谱")
    parser.add_argument("--data", type=Path, default=PROJECT / "data")
    parser.add_argument("--graphml", type=Path, help="导出 GraphML 的目标文件")
    connection = parser.add_mutually_exclusive_group()
    connection.add_argument("--neo4j-url", help="Neo4j HTTP 地址，例如 http://localhost:7474")
    connection.add_argument("--neo4j-uri", help="Neo4j 连接 URI，例如 neo4j+s://<Aura 实例>.databases.neo4j.io")
    parser.add_argument("--database", default="neo4j")
    parser.add_argument("--user", default="neo4j")
    args = parser.parse_args()

    try:
        nodes, edges, skipped = build_graph(args.data)
        output = args.graphml
        if not (args.neo4j_url or args.neo4j_uri) and output is None:
            output = PROJECT / "tang_poetry.graphml"
        if output is not None:
            write_graphml(output, nodes, edges)
            print(f"GraphML 已导出至 {output}")
        if args.neo4j_url or args.neo4j_uri:
            password = os.environ.get("NEO4J_PASSWORD")
            if password is None:
                password = getpass("Neo4j 密码：")
            if args.neo4j_uri:
                import_neo4j_bolt(args.neo4j_uri, args.database, args.user, password, nodes, edges)
            else:
                import_neo4j(args.neo4j_url, args.database, args.user, password, nodes, edges)
            print(f"Neo4j 已导入至数据库 {args.database}")
    except (OSError, ValueError, RuntimeError) as error:
        parser.exit(1, f"构建失败：{error}\n")
    print("节点", dict(Counter(label for label, _ in nodes.values())))
    print("关系", dict(Counter(key[1] for key in edges)))
    if skipped:
        print("标注表中未匹配到现有诗节点的 ID", ", ".join(skipped))


if __name__ == "__main__":
    main()
