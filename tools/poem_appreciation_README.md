# 唐诗赏析数据（开源数据集方案）

## 数据源与合规
- **来源**：[byj233/ChinesePoetryLibrary](https://github.com/byj233/ChinesePoetryLibrary) 唐目录（55 分片 / 5.5 万首）
- **许可证**：MPL-2.0；仓库 README 声明「仅学习用途，二次开发需开源，商用需授权」
- **合规结论**：本仓库为公开课程项目（满足"开源"条件），仅作学习展示，不商用 → 可用。
  前端须标注来源：`赏析/译文来自 ChinesePoetryLibrary (byj233, MPL-2.0)`。
- **为何不用古诗文网**：其赏析正文为网站/出版社版权内容，批量抓取再分发到公开仓库有侵权风险；
  且站内搜索强制登录，无法按标题批量定位页面。此数据集的赏析为 **AI 生成**，规避该风险。

## 覆盖情况（对应 poems/tang_famous_poems.csv）
| 指标 | 数值 |
|---|---|
| CSV 目标诗数 | 19929 |
| 匹配成功 | 17259（86.6%） |
| 有实质内容 | 17167 |
| 正文精确匹配 | 12753 |
| 标题+作者+正文前缀 | 4024 |
| 异文前缀校正 | 482 |
| 未匹配 | 2670（来源库无对应作，多为冷门异文） |

## 数据文件
- `public/data/appreciation/app_0..f.json` — 按 CSV id 首字符分 16 片，共约 30MB，前端按 id 首字符按需加载单片（约 2MB）。
- `public/data/appreciation/manifest.json` — `{csv_id: 分片key}` 索引（788KB）。
- `tools/_appreciation_full.json` — 完整母本（30MB，不提交，仅供样例/校验）。
- `tools/build_poem_appreciation.py` — 匹配生成脚本（幂等）。

## 单条字段
```json
"id": { "t": "库标题", "tr": "译文", "ap": "赏析全文", "no": [{"w":"词","m":"释义"}], "tg": ["标签"], "pid": 库内poetry_id }
```

## 重新生成
1. 下载分片到 `C:/Users/zhuig/AppData/Local/Temp/byj_tang_cache`（脚本见会话记录）。
2. `python tools/build_poem_appreciation.py`

## 前端接入（待定）
前端诗词库目前仅 mockGraph.js 中十余首示例诗。本数据按 csv id 索引，
接入 19929 首需另行构建诗词主数据 + 按需加载逻辑，尚未改动前端。
