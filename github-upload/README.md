# 唐诗知识图谱

Vue 3 前端、FastAPI 后端和 Neo4j 知识库。前端基于仓库提交 `98b2f01` 更新，保留 `frontend` 目录结构。

## 拉取项目

本版本位于仓库根目录下的 `github-upload` 文件夹。首次使用时执行以下命令。

```powershell
git clone https://github.com/yangnvfu/mapping-knowledge-domain.git
cd mapping-knowledge-domain/github-upload
```

已有本地仓库时，在仓库根目录执行 `git pull`，再进入 `github-upload`。下文的安装、后端启动和测试命令均在 `github-upload` 中运行，前端命令在其 `frontend` 中运行。

本目录包含前后端源码、前端静态资源、Neo4j 构建脚本及 CSV。DeepSeek 密钥、模型和 Neo4j 连接配置已按要求随 `poetry/.env` 提交，仓库读者能够查看和使用这些凭据。

## 环境要求

Python 3.10 及以上版本，Node.js 20.19+、22.12+ 或 24.x，Git。当前配置连接已部署的 Neo4j Aura 实例，本机安装 Python 和 Node.js 后即可按下述步骤启动。安装依赖以及访问 Neo4j Aura、DeepSeek 需要联网。

## 配置并启动后端

在 `github-upload` 目录运行以下命令。

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r poetry/requirements.txt
```

随附的 `poetry/.env` 已配置 DeepSeek 密钥、`deepseek-chat` 模型以及 Neo4j Aura 的连接地址、用户名、密码和数据库名，后端启动时自动读取。文件同时保留 Aura 实例 ID 和名称作为实例信息。已有系统环境变量优先，也可通过下述 `--credentials` 参数指定其他数据库连接信息。实例需在 Aura 控制台中处于运行状态。当前 `.gitignore` 允许提交 `poetry/.env`，其中的任何配置均可随上传公开。

```powershell
.\.venv\Scripts\python.exe -m poetry.api
```

后端默认地址为 http://127.0.0.1:8000，接口文档为 http://127.0.0.1:8000/docs。也可以通过 `--credentials` 指定 Aura 下载的连接信息文件。

## 启动前端

在另一个终端运行以下命令。

```powershell
cd frontend
npm ci
npm run dev
```

打开终端显示的地址，通常为 http://localhost:5173。前端将 `/api` 转发到本机 8000 端口，可通过 `POETRY_API_TARGET` 环境变量指定其他后端地址。

## 确认页面与接口

保持前后端两个终端运行，在浏览器打开前端终端显示的地址。默认显示诗人卡片。可以按以下操作检查。

1. 打开“诗人知识图谱”，点击诗人，确认进入包含属性的局部图。
2. 打开“诗词鉴赏”，确认正文加载，点击“查看关联”查询 Neo4j。
3. 打开“诗词知识图谱”，点击“查询”，确认图谱显示。
4. 打开“诗词问答”，输入“李白有哪些包含月意象的诗？列出3首。”，确认显示查询结果和库内依据。

也可以用 PowerShell 检查接口。

```powershell
Invoke-RestMethod http://127.0.0.1:8000/openapi.json
Invoke-RestMethod "http://localhost:5173/api/poems?limit=1"
```

## 常见启动问题

- 后端终端需显示 `Application startup complete`。若 8000 端口被占用，可在 `github-upload` 目录用下方命令启动到其他端口，并同步设置前端代理。

```powershell
.\.venv\Scripts\python.exe -m poetry.api --port 8001
```

在另一个终端进入 `frontend` 后运行下面的命令。

```powershell
$env:POETRY_API_TARGET = "http://127.0.0.1:8001"
npm run dev -- --port 5174
```

- 前端默认 5173 端口被占用时，Vite 可能选择后续端口，请打开终端实际显示的地址。
- 页面问答显示 `Not Found` 时，检查后端接口文档是否包含 `POST /api/qa`，并停止旧后端后重新启动。
- 数据库连接失败时，检查 Aura 控制台中的实例是否处于运行状态，以及本机是否能访问实例。旧的 `NEO4J_*` 或 `DEEPSEEK_*` 系统环境变量会覆盖随附配置。
- 每次拉取后若后端代码有更新，需要重启后端。依赖文件有更新时，重新安装依赖。
- 安装前端依赖时如出现依赖审计提示，可查看 `npm audit`。自动强制升级可能改变依赖兼容性。

## 初始化 Neo4j

已有构建好的数据库时可直接连接。新数据库可通过随附的 CSV 和脚本导入，在 `github-upload` 目录运行下面的命令。将连接地址、数据库名和用户名换成自己的配置，并按提示输入密码。

```powershell
.\.venv\Scripts\python.exe -m poetry.build_graph --neo4j-uri "neo4j://127.0.0.1:7687" --database "neo4j" --user "neo4j"
```

脚本使用节点 ID 和关系端点执行 `MERGE`，可重复导入。示例查询见 `poetry/queries.cypher`。

## 当前功能

- 诗人图谱总图展示诗人及其关系，点击诗人进入包含属性的局部图。
- 诗词图谱从 Neo4j 读取，可按诗人、意象查询，也可聚焦单首作品。
- 诗词库保留正文、拼音、译文、赏析与分页，并可查询库内关联和跳转图谱。
- 诗词问答由 DeepSeek 解析查询条件，后端执行固定的只读 Neo4j 查询，回答和作品依据来自实际查询结果。
- 问答支持最近 6 轮追问、作品数量、原文、意象、题材、收录信息和失败重试。查无记录及未收录的生平、译文、赏析等信息会明确提示。

本地诗词索引有 64,424 条，Neo4j 构建数据收录 19,927 条作品。诗人社会关系沿用前端本地数据。自然语言查询条件可能识别有误，用户可以更正作者、标题或关键词。

## 验证

在 `github-upload` 目录运行后端测试。

```powershell
.\.venv\Scripts\python.exe -m unittest poetry.test_qa -v
```

前端生产构建在 `frontend` 目录运行 `npm run build`。部署时需同时运行后端，并将 `/api` 请求转发到后端。

前端数据来源及说明保留在相关构建脚本和随附资料中。

## 本次验证结果

2026 年 12 月 13 日，在 Windows、Python 3.13 和 Node.js 24.16.0 环境中进行了独立安装验证。

- 将上传内容创建为本地 Git 仓库并克隆到干净目录，确认 `poetry/.env`、前端静态资源和后端 CSV 均随克隆保留。
- 新建虚拟环境并安装 `requirements.txt`，后端 10 项测试通过。
- 在没有 `node_modules` 的副本中运行 `npm ci`，安装成功，前端生产构建通过。
- 使用独立的 8001/5174 端口启动，真实 Edge 浏览器验证了诗人卡片、诗人图谱、诗词关联查询和作品图谱跳转。
- 问答“李白有哪些包含月意象的诗？列出3首。”成功返回 Neo4j 查询结果和 3 首作品依据。浏览器检查未发现页面运行错误或失败的 API 请求。

本次安装验证使用本地 Git 克隆及独立副本，远程上传后的版本需按上述路径进入 `github-upload`。实际运行需要随附配置仍有效、Aura 实例处于运行状态，并可连接 DeepSeek。`npm ci` 首次审计提示 1 项中等风险依赖问题，构建仍成功，相关依赖版本保留在 `package-lock.json`。
