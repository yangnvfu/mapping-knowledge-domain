# 古诗词知识图谱前端

基于 Vue 3、Vite 和 ECharts 的古诗词知识图谱可视化前端，包含诗人库、诗词库、诗人知识图谱、诗词知识图谱和诗词问答五个功能模块。

## 环境要求

开始前请确认本机已安装：

- Node.js：建议使用 Node.js 20 LTS 或 Node.js 22 LTS
- npm：Node.js 官方安装包通常已自带 npm

在终端执行以下命令检查是否安装成功：

```bash
node -v
npm -v
```

如果提示找不到命令，请先安装 Node.js：https://nodejs.org/

## 安装依赖

在终端中进入项目目录，即 `package.json` 所在目录：

```bash
cd "D:\知识图谱课程项目\poetry-kg-frontend\frontend"
```

安装项目依赖：

```bash
npm install
```

如果安装速度较慢，可以临时使用淘宝 npm 镜像：

```bash
npm install --registry=https://registry.npmmirror.com
```

项目使用 `package-lock.json` 锁定依赖版本，正常情况下请提交该文件，但不要提交 `node_modules`。

## 启动开发服务器

```bash
npm run dev
```

启动成功后，终端会显示本地访问地址，通常为：

```text
http://localhost:5173/
```

在浏览器中打开该地址即可查看页面。开发模式下修改源码后，页面会自动更新。

如果 5173 端口被占用，Vite 可能自动改用其他端口，请以终端输出的地址为准。

## 构建与预览

生成生产环境构建文件：

```bash
npm run build
```

构建结果默认输出到 `dist/` 目录，该目录不需要提交到 Git。

本地预览生产构建：

```bash
npm run preview
```

预览地址通常为：

```text
http://localhost:4173/
```

## 主要技术依赖

| 依赖 | 用途 |
| --- | --- |
| Vue 3 | 前端组件和页面开发 |
| Vite | 项目构建与开发服务器 |
| ECharts | 知识图谱关系图可视化 |
| @vitejs/plugin-vue | Vite 的 Vue 单文件组件支持 |

## 当前数据说明

前端读取的是 `frontend/public/data/` 下的静态数据，不依赖后端服务：

| 文件 | 内容 |
| --- | --- |
| `poets-index.json` | 2573 位诗人轻量索引 |
| `poets/detail-*.json` | 诗人详情分片（小传、代表作、体裁分布、诗词题材） |
| `poems/index.json` | 64424 首诗词索引（标题/作者/朝代，约 7.5MB；含 hasApp 标志，56856 首有赏析） |
| `poems/poems_<k>.json` | 正文分片，按诗词 id 首字符分 16 片，按需加载（约 15.5MB） |
| `poems/tag-index.json` | 题材倒排索引 `{标签: [索引下标]}`，用于「题材 → 诗」筛选（含赏析 AI 标签 + 国学荟萃题材） |
| `poems/authors.json` | 诗词库收录作者表（238 位）及其作品数 |
| `appreciation/app_<k>.json` | 赏析分片（译文/赏析/注释/标签），16 片约 95MB，按需加载单片约 6MB |

`poems/tag-index.json` 与 `poems/authors.json` 由 `tools/build_tag_index.py` 生成，
数据源是赏析分片里的 `tg` 标签，改动赏析数据后需重新执行：

```bash
python tools/build_tag_index.py
```

### 用国学荟萃题材补充标签

赏析标签由 AI 生成，部分题材（如「庐山」「长江」）搜不到对应诗，
可用国学荟萃（guoxuehuicui.com）的诗人题材分类补充。已对诗词库收录的全部 18 位诗人执行：

```bash
# 抓取指定诗人的题材诗清单，追加到 tools/gxhc_topic_poems.json（支持断点续传，已抓的会跳过）
python tools/fetch_gxhc_topic_poems.py 杜甫 王维          # 也可不带参数，默认白居易 李白
python tools/merge_gxhc_topics.py                          # 标题+正文匹配后合并进 tag-index.json，并输出缺失清单
```

覆盖诗词库收录的 238 位诗人（18 位赏析诗人 + 220 位扩容诗人）共 3461 个题材、6521 条诗记录，
匹配 6283 条（96.4%），累计 8455 首诗获得题材标签，标签总数 3595 个。
例如白居易·庐山 21 首、杜甫·忧国忧民 199 首、韦应物·咏物诗 14 首、王之涣·送别诗 3 首。
`tools/gxhc_topic_missing.csv` 是「网站有、诗词库没有」的诗（67 条），可用于后续导入。
`tools/gxhc_topic_source.json` 记录标签来源，便于追溯。
`tools/gxhc_topic_match_report.json` 为匹配统计报告。
**注意**：重跑 `build_tag_index.py` 会覆盖国学荟萃补充的标签，之后需再执行一次
`merge_gxhc_topics.py`。

### 扩容诗词库（其他诗人的代表作/题材跳转）

原诗词库仅 18 位诗人，其它诗人在小卡点代表作/题材无诗可跳。用 `poems_tang_final.csv`
（91039 首全唐诗，与现有 id 同源）把「国学会萃有题材 + 详情有代表作」的 220 位诗人
名下 44495 首诗追加入库，采用**追加式**（现有 19929 首 id/顺序不变，下标稳定）：

```bash
python tools/expand_poem_dataset.py       # 扩容 index/正文分片，输出目标名单到 poem_expanded_targets.json
python tools/fetch_gxhc_topic_poems.py --file tools/poem_expanded_targets.json   # 批量抓题材（断点续传）
python tools/build_tag_index.py           # 重建 AI 标签基线（会重算 authors.json）
python tools/merge_gxhc_topics.py         # 补回国学会萃题材标签
```

扩容后 64424 首、238 位诗人。重跑顺序必须是
`build_tag_index.py` → `merge_gxhc_topics.py`，否则题材标签会被覆盖。
备份在 `tools/_backup_expand/`。

### 补全新增诗的赏析

扩容后新增诗原本无赏析，用原方法从 byj233/ChinesePoetryLibrary 唐数据集（临时缓存
`byj_tang_cache` 的 55 个分片）重建全量赏析，覆盖 56856/64424 首（88.7%）：

```bash
python tools/rebuild_appreciation_full.py    # 全量重建母本+16分片，并同步更新 index.json 的 hasApp
```

该脚本会自动设置 index 的 `hasApp` 标志（前端据此显示"赏析"按钮）。
备份在 `tools/_backup_app/`。**注意**：它不改 `tag-index.json`；若希望新赏析的 tg 标签
也进入题材筛选，需在它之后重跑 `build_tag_index.py` → `merge_gxhc_topics.py`。

### 诗人小卡标签分层（题材 / 载体 / 选集 / 体式 …）

小卡的 `poemTags` 来自国学荟萃 themes，300+ 个名字里混着体裁、载体、表达方式、
风格、选集、词牌等不同维度。`tools/apply_tag_taxonomy.py` 按
`tools/poem_tag_taxonomy.py` 的分类表把它们拆成 `tagGroups`：

| 类别 | 例子 |
|---|---|
| 题材 | 送别诗、咏物诗、边塞诗、咏史诗、写景 |
| 载体 | 题壁诗、题画诗 |
| 表达方式 | 借景抒情、托物言志、抒情诗、叙事诗 |
| 风格 | 婉约、婉约词、豪放派诗词 |
| 体式 | 民歌、寓言诗、组诗、试帖诗 |
| 时令天象 / 节日民俗 / 植物花卉 / 动物 / 地名名胜 / 情感主题 / 人物 / 生活场景 | 春天、重阳节、牡丹、鹤、庐山、离别、王昭君、生病 |
| 词牌 | 菩萨蛮、清平乐（来自 gxhc `cipai`） |
| 体裁 | 乐府、相和歌辞 → 并入「体裁分布」计数，不再作为标签 |

```bash
python tools/apply_tag_taxonomy.py --dry   # 预览分组
python tools/apply_tag_taxonomy.py         # 写入详情分片的 tagGroups，并把乐府并入 genres
```

所有标签一律「筛不到作品就隐去」，整组无命中则整组不渲染，标签区不会出现灰色禁用按钮。
选集（gxhc `anthologies`，如唐诗三百首、古文观止）**整类不展示**：它只说明作品被收进
哪个选本，既不是题材，也无法在诗词库中按诗筛选，故由 `poem_tag_taxonomy.DROP_CATEGORIES`
统一剔除，同时从 `poemTags` 清掉。
词牌（gxhc `cipai`）按诗题匹配（"浣溪沙 一"这类标题里带词牌名）。
`poemTags` 其余保持原样，诗人小卡与跳转解析不受影响。
备份在 `tools/_backup_poets_taxonomy/`。

### 诗人知识图谱的类别

`tools/build_poet_graph.py` 生成 `src/data/poetGraph.js`。标签节点的类别直接复用
`poem_tag_taxonomy.classify()`，与诗人小卡完全同口径，不再把节气、地名混进「题材」：

| 类别 | 当前节点数 | 示例 |
|---|---|---|
| 题材 | 9 | 送别诗、咏物诗、边塞诗、山水田园诗 |
| 地名名胜 | 9 | 长安、华山、庐山、潼关、长江 |
| 时令天象 | 7 | 春天、秋天、月亮、雨、雨后 |
| 节日民俗 | 4 | 重阳节、寒食节、春节、上巳 |
| 植物花卉 / 动物 / 生活场景 | 3/2/3 | 牡丹、鹤、战争 |
| 情感主题 / 表达方式 | 2/2 | 离别、壮志难酬、借景抒情 |

类别为**动态生成**：`BASE_CATEGORIES`（诗人/流派/祖籍/体裁）固定，其余按实际出现的
标签类别顺序追加，颜色见 `LABEL_COLORS`，关系词见 `EDGE_VALUE`。标签节点带 `tag: true`，
前端据此把节点画小一号（20px），不影响「诗词知识图谱」那套 mock 数据的尺寸。

```bash
python tools/build_poet_graph.py
```

新增/调整语义分类时先改 `poem_tag_taxonomy.py`，再依次重跑
`apply_tag_taxonomy.py` 与 `build_poet_graph.py`，两处始终一致。
备份在 `tools/_backup_graph/`。

## 页面联动

诗人库详情弹窗中的「代表作」与「题材与标签」支持点击跳转到诗词库：

- 代表作：按诗题（+作者）在诗词库中定位，命中后自动翻页、滚动高亮并展开赏析
- 题材标签：把标签解析为赏析标签（`咏物诗` → `咏物诗`、`咏物`；`春天` → 含"春"的标签），
  按「该作者 + 该题材」筛选；该作者名下无该题材作品时，降级展示全库该题材并给出提示
- 词牌标签：走 `mode:'cipai'`，按「该作者 + 诗题含词牌名」筛选（`findPoemsByCipai`），
  解析不到作品时不展示该词牌

跳转状态由 `src/api/poems.js` 的 `resolvePoetPoemLinks()` 计算：先读 `authors.json`
判断诗人是否被收录，未收录则不加载 2MB 索引，弹窗里给出「暂未收录」提示。
诗词库顶部会出现筛选条，可「清除筛选」回到全库浏览。

## 常见问题

### 1. 执行 npm install 报错

先检查 Node.js 是否符合版本要求，再尝试删除 `node_modules` 后重新安装：

```bash
npm install
```

如果仍失败，请把终端中的完整报错发给项目负责人。

### 2. npm run dev 后打不开页面

确认终端仍在运行，并使用终端显示的地址。不要关闭运行开发服务器的终端窗口。

### 3. 页面能运行，但提示端口被占用

结束之前运行的 Vite 进程，或使用 Vite 自动分配的新端口访问。
