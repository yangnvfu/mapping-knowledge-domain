/**
 * 诗词库数据集访问层
 *
 * 数据由 tools/build_poem_dataset.py + tools/build_poem_appreciation.py 构建，产物在 public/data/ 下：
 * - poems/index.json          全量索引 [{id,t,a,d,k,hasApp}]（标题/作者/朝代，约 2MB）
 * - poems/poems_<k>.json      正文分片 {id: content}（k = id 首字符，共 16 片）
 * - poems/tag-index.json      题材倒排 {t:{标签:[索引下标]}}（约 570KB，由 build_tag_index.py 生成）
 * - appreciation/app_<k>.json 赏析分片 {id: {tr,ap,no,tg}}（同一 k 规则）
 *
 * 策略：索引一次加载，正文与赏析按 id 首字符按需加载并常驻内存缓存。
 * 19929 首全部来自 poems/tang_famous_poems.csv（全唐诗）。
 */

const DATA_BASE = `${import.meta.env.BASE_URL}data`

let indexCache = null
let tagIndexCache = null
const contentShardCache = new Map()   // k -> {id: content}
const appShardCache = new Map()       // k -> {id: {tr,ap,...}}
const pinyinShardCache = new Map()    // k -> {id: [{zi,py},...]}

/**
 * 加载全量诗词索引（只请求一次）
 * @returns {Promise<Array<{id:string,t:string,a:string,d:string}>>}
 */
export async function loadPoemIndex() {
  if (indexCache) return indexCache
  const res = await fetch(`${DATA_BASE}/poems/index.json`)
  if (!res.ok) throw new Error(`诗词索引加载失败: ${res.status}`)
  indexCache = await res.json()
  return indexCache
}

/**
 * 按 id 首字符加载正文分片并缓存
 * @param {string} k - id 首字符（0-9a-f）
 * @returns {Promise<Object>} {id: content}
 */
async function loadContentShard(k) {
  if (contentShardCache.has(k)) return contentShardCache.get(k)
  const res = await fetch(`${DATA_BASE}/poems/poems_${k}.json`)
  if (!res.ok) throw new Error(`正文分片加载失败: ${k}`)
  const data = await res.json()
  contentShardCache.set(k, data)
  return data
}

/**
 * 批量取若干诗的正文（自动按需加载涉及的分片）
 * @param {string[]} ids - 诗词 id 数组
 * @returns {Promise<Object>} {id: content}
 */
export async function loadPoemContents(ids) {
  const keys = [...new Set(ids.map(id => id[0]))]
  const shards = await Promise.all(keys.map(loadContentShard))
  const merged = {}
  shards.forEach(s => Object.assign(merged, s))
  return merged
}

/**
 * 按 id 首字符加载赏析分片并缓存
 * @param {string} k - id 首字符
 * @returns {Promise<Object>} {id: {tr,ap,no,tg}}
 */
async function loadAppShard(k) {
  if (appShardCache.has(k)) return appShardCache.get(k)
  const res = await fetch(`${DATA_BASE}/appreciation/app_${k}.json`)
  if (!res.ok) throw new Error(`赏析分片加载失败: ${k}`)
  const data = await res.json()
  appShardCache.set(k, data)
  return data
}

/**
 * 取单首诗的赏析数据（译文/赏析/注释/标签），无则返回 null
 * @param {string} id - 诗词 id
 * @returns {Promise<{tr:string,ap:string,no:Array,tg:Array}|null>}
 */
export async function loadPoemAppreciation(id) {
  try {
    const shard = await loadAppShard(id[0])
    return shard[id] || null
  } catch (e) {
    return null
  }
}

/**
 * 按 id 首字符加载拼音分片并缓存
 * @param {string} k - id 首字符（0-9a-f）
 * @returns {Promise<Object>} {id: [{zi,py}, ...]}
 */
async function loadPinyinShard(k) {
  if (pinyinShardCache.has(k)) return pinyinShardCache.get(k)
  const res = await fetch(`${DATA_BASE}/pinyin/py_${k}.json`)
  if (!res.ok) throw new Error(`拼音分片加载失败: ${k}`)
  const data = await res.json()
  pinyinShardCache.set(k, data)
  return data
}

/**
 * 批量取若干诗的逐字拼音（自动按需加载涉及的分片）
 * @param {string[]} ids - 诗词 id 数组
 * @returns {Promise<Object>} {id: [{zi,py}, ...]}
 */
export async function loadPoemPinyin(ids) {
  const keys = [...new Set(ids.map(id => id[0]))]
  try {
    const shards = await Promise.all(keys.map(loadPinyinShard))
    const merged = {}
    shards.forEach(s => Object.assign(merged, s))
    return merged
  } catch (e) {
    return {}
  }
}

/**
 * 在本地索引中搜索诗词（标题 / 作者 / 正文不含，正文按需加载后不参与搜索以省内存）
 * @param {string} keyword - 关键词，可为空
 * @returns {Promise<{list:Array,total:number}>}
 */
export async function searchPoemIndex(keyword = '') {
  const index = await loadPoemIndex()
  const kw = keyword.trim()
  if (!kw) return { list: index, total: index.length }
  const lower = kw.toLowerCase()
  const list = index.filter(
    p => p.t.toLowerCase().includes(lower) || p.a.toLowerCase().includes(lower)
  )
  return { list, total: list.length }
}

/* ------------------------------------------------------------------ *
 * 题材 / 代表作跳转支持
 * ------------------------------------------------------------------ */

/**
 * 加载题材倒排索引（只请求一次）
 * @returns {Promise<{n:number,t:Object<string,number[]>}>}
 */
export async function loadPoemTagIndex() {
  if (tagIndexCache) return tagIndexCache
  const res = await fetch(`${DATA_BASE}/poems/tag-index.json`)
  if (!res.ok) throw new Error(`题材索引加载失败: ${res.status}`)
  tagIndexCache = await res.json()
  return tagIndexCache
}

/** 题材词尾缀（"咏物诗"→"咏物"） */
const TOPIC_SUFFIX = /[诗文歌曲赋词]$/

/**
 * 把题材名解析为赏析标签集合（同步版本，调用方需自行保证标签表已加载）
 * @param {Object<string,number[]>} table - tag-index.t
 * @param {string} topic - 题材名，如"咏物诗""春天"
 * @returns {string[]} 命中的标签，空数组表示无法解析
 */
function resolveTagsFrom(table, topic) {
  const name = (topic || '').trim()
  if (!name) return []
  const keys = Object.keys(table)

  // 1) 完全同名；同时并入去尾缀后的同义标签（"咏物诗" 与 "咏物" 是同一题材）
  const core = name.replace(TOPIC_SUFFIX, '')
  const exact = new Set()
  if (table[name]) exact.add(name)
  if (core && core !== name && table[core]) exact.add(core)
  if (exact.size) return [...exact]

  // 2) 标签包含题材，或题材包含标签（保留 2 字以上，避免单字噪声）
  let hit = keys.filter(k => k.length >= 2 && k.includes(name))
  if (!hit.length) hit = keys.filter(k => k.length >= 2 && name.includes(k) && name.length - k.length <= 2)

  // 3) 去掉"诗/词/曲"等尾缀再试
  if (!hit.length && core && core !== name) {
    hit = keys.filter(k => k.length >= 2 && k.includes(core))
  }

  // 4) 季节/天象类（"春天"→"春日、春景…"，"月亮"→"月夜、望月…"）
  if (!hit.length) {
    const core = name[0]
    if ('春夏秋冬'.includes(core)) hit = keys.filter(k => k.includes(core))
    else if (name === '月亮' || name === '明月') hit = keys.filter(k => k.includes('月'))
  }

  return hit
}

/**
 * 把诗人小卡里的题材（如"咏物诗""春天""送别诗"）解析为赏析标签集合。
 * 标签体系来自赏析数据（"咏物""春日""送别诗"），与页面题材存在同义/缩写差异，
 * 因此按「精确 → 去尾缀包含 → 季节首字」三级逐步放宽。
 * @param {string} topic - 题材名
 * @returns {Promise<string[]>} 命中的标签列表，空数组表示无法解析
 */
export async function resolveTopicTags(topic) {
  const { t } = await loadPoemTagIndex()
  return resolveTagsFrom(t, topic)
}

/**
 * 按题材 + 作者筛选诗词
 * @param {string} topic - 题材名，如"送别诗"
 * @param {Object} [opt]
 * @param {string} [opt.author] - 限定作者，为空则全库
 * @returns {Promise<{list:Array, tags:string[], byAuthor:boolean}>}
 *   list 为命中的索引条目；tags 为实际用到的赏析标签；byAuthor 表示是否成功叠加了作者过滤
 */
export async function findPoemsByTopic(topic, opt = {}) {
  const [index, { t }] = await Promise.all([loadPoemIndex(), loadPoemTagIndex()])
  const tags = await resolveTopicTags(topic)
  if (!tags.length) return { list: [], tags: [], byAuthor: false }

  const idxSet = new Set()
  for (const tag of tags) {
    for (const i of t[tag] || []) idxSet.add(i)
  }

  const author = (opt.author || '').trim()
  // 稳定排序：有赏析的排前面，首屏能直接展开，其余保持索引原顺序
  const all = [...idxSet]
    .sort((a, b) => a - b)
    .map(i => index[i])
    .filter(Boolean)
    .sort((a, b) => (b.hasApp ? 1 : 0) - (a.hasApp ? 1 : 0))
  if (!author) return { list: all, tags, byAuthor: false }

  const own = all.filter(p => p.a === author)
  if (own.length) return { list: own, tags, byAuthor: true }
  // 该作者名下没有该题材作品时，回退到全库该题材，由页面提示
  return { list: all, tags, byAuthor: false }
}

/**
 * 归一化诗题，用于跨数据源匹配：
 * 去掉国学会萃特有的"·"前缀、括注（"（一作…）"）、重复空格
 * @param {string} title - 原始标题
 * @returns {string}
 */
export function normalizeTitle(title = '') {
  return title
    .replace(/^[·・.．\s、]+/, '')
    .replace(/[（(][^）)]*[）)]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * 在诗词库中按标题（+作者）定位代表作
 * 优先「标题 + 作者」精确命中，其次同作者标题包含匹配（如"决绝词三首 其"→"决绝词三首"）
 * @param {string} title - 代表作标题
 * @param {string} [author] - 诗人姓名
 * @returns {Promise<Array>} 命中的索引条目（最多 5 条）
 */
export async function findPoemsByTitle(title, author = '') {
  const index = await loadPoemIndex()
  const key = normalizeTitle(title)
  if (!key) return []

  const sameAuthor = author ? index.filter(p => p.a === author) : index
  let hits = sameAuthor.filter(p => p.t === key)
  if (!hits.length) hits = sameAuthor.filter(p => p.t.includes(key) || key.includes(p.t))
  if (!hits.length && author) {
    // 作者名在诗词库里可能写作别名，退化为全库标题匹配
    hits = index.filter(p => p.t === key)
    if (!hits.length) hits = index.filter(p => p.t.includes(key))
  }
  return hits.slice(0, 5)
}

/**
 * 按词牌筛选诗词（词牌名出现在诗题里，如「浣溪沙 一」）
 * @param {string} name - 词牌名，如"浣溪沙"
 * @param {string} [author] - 限定作者；该作者名下无命中时回退全库
 * @returns {Promise<{list:Array, byAuthor:boolean}>}
 */
export async function findPoemsByCipai(name, author = '') {
  const index = await loadPoemIndex()
  const key = (name || '').trim()
  if (!key) return { list: [], byAuthor: false }

  const all = index
    .filter(p => p.t && p.t.includes(key))
    .sort((a, b) => (b.hasApp ? 1 : 0) - (a.hasApp ? 1 : 0))
  const owner = (author || '').trim()
  if (!owner) return { list: all, byAuthor: false }

  const own = all.filter(p => p.a === owner)
  if (own.length) return { list: own, byAuthor: true }
  return { list: all, byAuthor: false }
}

let authorCache = null

/**
 * 加载「诗词库收录作者 → 作品数」小表（约 260B）
 * 诗人库用它先判断某诗人是否有作品可跳转，避免为 2573 位诗人拉 2MB 索引
 * @returns {Promise<Object<string,number>>}
 */
export async function loadPoemAuthors() {
  if (authorCache) return authorCache
  const res = await fetch(`${DATA_BASE}/poems/authors.json`)
  if (!res.ok) throw new Error(`诗词库作者表加载失败: ${res.status}`)
  authorCache = await res.json()
  return authorCache
}

/**
 * 为诗人小卡的「代表作 / 诗词题材」计算可跳转状态
 * 代表作：诗名能在诗词库中定位（优先同作者，其次全库精确标题）
 * 题材：能解析出赏析标签，且该诗人名下有该题材的作品
 * @param {Object} poet - 诗人详情 {name, majorWorks, poemTags}
 * @returns {Promise<{available:boolean, works:Object, topics:Object}>}
 *   available 表示该诗人是否被诗词库收录；works[w]={ok,count}；topics[t]={ok,count,tags}
 */
export async function resolvePoetPoemLinks(poet = {}) {
  const name = poet.name || ''
  const authors = await loadPoemAuthors()
  const none = { available: false, works: {}, topics: {} }
  if (!name || !authors[name]) return none

  const [index, tagIndex] = await Promise.all([loadPoemIndex(), loadPoemTagIndex()])
  const table = tagIndex.t

  const own = []
  index.forEach((p, i) => { if (p.a === name) own.push(i) })

  const works = {}
  for (const raw of poet.majorWorks || []) {
    const key = normalizeTitle(raw)
    if (!key) { works[raw] = { ok: false, count: 0 }; continue }
    let hits = own.filter(i => index[i].t === key)
    if (!hits.length) hits = own.filter(i => index[i].t.includes(key) || key.includes(index[i].t))
    if (!hits.length) {
      // 作者在库内但诗题有异写时，退化为全库精确标题
      for (let i = 0; i < index.length; i++) {
        if (index[i].t === key) hits.push(i)
      }
    }
    works[raw] = { ok: hits.length > 0, count: hits.length }
  }

  const topics = {}
  // 小卡已按题材/载体/选集等分组，这里把分组里的标签一并纳入解析，
  // 避免出现「分组里有、poemTags 里没有」的标签无法跳转。
  const allTopics = []
  const seen = new Set()
  const pushTopic = (t) => {
    const name = typeof t === 'string' ? t : t && t.name
    if (name && !seen.has(name)) { seen.add(name); allTopics.push(name) }
  }
  for (const t of poet.poemTags || []) pushTopic(t)
  for (const g of poet.tagGroups || []) for (const t of g.tags || []) pushTopic(t)

  // 词牌不在题材索引里（索引只收赏析标签与国学荟萃题材），
  // 但词牌名会直接出现在诗题中，按标题匹配比走标签更准确。
  const cipaiSet = new Set()
  for (const g of poet.tagGroups || []) {
    if (g.key !== '词牌') continue
    for (const t of g.tags || []) if (t && t.name) cipaiSet.add(t.name)
  }

  for (const topic of allTopics) {
    if (cipaiSet.has(topic)) {
      const hits = index.filter(p => p.t && p.t.includes(topic))
      const ownHits = hits.filter(p => p.a === name)
      topics[topic] = {
        ok: ownHits.length > 0,
        count: ownHits.length,
        total: hits.length,
        tags: [],
        mode: 'cipai'
      }
      continue
    }
    const tags = resolveTagsFrom(table, topic)
    if (!tags.length) { topics[topic] = { ok: false, count: 0, total: 0, tags: [] }; continue }
    const set = new Set()
    for (const tag of tags) for (const i of table[tag] || []) set.add(i)
    let count = 0
    for (const i of own) if (set.has(i)) count++
    // count 为该作者名下命中的作品数；total 为全库该题材作品数（用于提示"该题材下暂无其作品"）
    topics[topic] = { ok: count > 0, count, total: set.size, tags }
  }

  return { available: true, works, topics }
}
