/**
 * 诗人数据集访问层
 *
 * 数据由 tools/build_dataset.py 从 OpenQTS 构建，产物放在 public/data/ 下：
 * - poets-index.json      全量索引（姓名/拼音别名/朝代/作品数/摘要）
 * - shard-map.json        id -> 详情分片文件名
 * - poets/detail-XXX.json 详情分片（每位诗人完整资料）
 * - poems.json            作品库（作者 -> 作品列表）
 *
 * 采用「索引一次加载 + 详情按需加载」两层策略：
 * 首屏只拉约 560KB 索引，搜索完全在本地完成，零网络延迟；
 * 点击某诗人时才请求他所在的分片，只拉 50 人那份。
 */

const DATA_BASE = `${import.meta.env.BASE_URL}data`

let indexCache = null
let shardMapCache = null
let poemBankCache = null
const shardCache = new Map()

/**
 * 加载全量诗人索引（只请求一次，之后走内存缓存）
 * @returns {Promise<Array>}
 */
export async function loadPoetIndex() {
  if (indexCache) return indexCache
  const res = await fetch(`${DATA_BASE}/poets-index.json`)
  if (!res.ok) throw new Error(`诗人索引加载失败: ${res.status}`)
  indexCache = await res.json()
  return indexCache
}

/**
 * 加载 id -> 分片文件名 映射
 * @returns {Promise<Object>}
 */
async function loadShardMap() {
  if (shardMapCache) return shardMapCache
  const res = await fetch(`${DATA_BASE}/shard-map.json`)
  if (!res.ok) throw new Error(`分片映射加载失败: ${res.status}`)
  shardMapCache = await res.json()
  return shardMapCache
}

/**
 * 按诗人 id 加载其完整详情（自动定位分片并缓存）
 * @param {string} id - 诗人 id，如 P0002
 * @returns {Promise<Object|null>}
 */
export async function loadPoetDetail(id) {
  if (!id) return null
  const map = await loadShardMap()
  const shard = map[id]
  if (!shard) return null

  if (!shardCache.has(shard)) {
    const res = await fetch(`${DATA_BASE}/poets/${shard}`)
    if (!res.ok) throw new Error(`分片加载失败: ${shard}`)
    shardCache.set(shard, await res.json())
  }
  const list = shardCache.get(shard)
  return list.find(p => p.id === id) || null
}

/**
 * 加载作品库（按需，供诗词鉴赏使用）
 * @returns {Promise<Object>}
 */
export async function loadPoemBank() {
  if (poemBankCache) return poemBankCache
  const res = await fetch(`${DATA_BASE}/poems.json`)
  if (!res.ok) throw new Error(`作品库加载失败: ${res.status}`)
  poemBankCache = await res.json()
  return poemBankCache
}

/**
 * 在本地索引中搜索诗人
 *
 * 匹配规则（按优先级）：
 * 1. 姓名完全等于关键词
 * 2. 姓名包含关键词
 * 3. 别名（繁体原名）包含关键词 —— 让「劉禹錫」也能搜到刘禹锡
 * @param {string} keyword - 关键词
 * @param {number} limit - 返回上限
 * @returns {Promise<Array>}
 */
export async function searchPoets(keyword = '', limit = 60) {
  const list = await loadPoetIndex()
  const kw = keyword.trim()
  if (!kw) return list.slice(0, limit)

  const exact = []
  const prefix = []
  const contains = []

  for (const p of list) {
    if (p.name === kw) {
      exact.push(p)
    } else if (p.name.startsWith(kw)) {
      prefix.push(p)
    } else if (
      p.name.includes(kw) ||
      (p.alias && p.alias.some(a => a.includes(kw)))
    ) {
      contains.push(p)
    }
    if (exact.length + prefix.length + contains.length >= limit * 3) break
  }
  return [...exact, ...prefix, ...contains].slice(0, limit)
}
