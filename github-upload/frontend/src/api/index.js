/**
 * 数据访问层
 *
 * 诗词与作品关系通过后端 API 读取 Neo4j。
 * 诗人社会关系使用本地数据，诗词问答通过后端调用 DeepSeek。
 */

import {
  links,
  poemDetails,
  poetDetails,
  poemAppreciation
} from '../data/mockGraph.js'

// 诗人图谱：节点 id 复用诗人库真实 id（如 P0002），与 PoetLibrary 对齐
import {
  poetNodes,
  poetLinks,
  POET_CATEGORIES,
  poetGraphBios
} from '../data/poetGraph.js'

// 诗人图谱节点关联作品：走本地 64k 索引，与诗人卡片跳转同源
import { findPoemsByTitle, findPoemsByTopic, loadPoemContents } from './poems.js'

/** 诗人图谱中收录了关系数据的诗人 id 集合 */
const poetGraphIdSet = new Set(
  poetNodes.filter(n => n.label === 'Poet').map(n => n.id)
)

async function getJson(path, parameters = {}) {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(parameters)) {
    if (value !== undefined && value !== null && value !== '') query.set(key, value)
  }
  const response = await fetch(query.size ? `${path}?${query}` : path)
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    const message = typeof body?.detail === 'string' ? body.detail : `查询失败（${response.status}）`
    throw new Error(message)
  }
  return response.json()
}

/**
 * 判断某诗人在诗人图谱中是否收录了关系数据
 * @param {string} id - 诗人真实 id，如 P0002
 * @returns {boolean}
 */
export function hasPoetRelations(id) {
  return poetGraphIdSet.has(id)
}

/**
 * 获取图谱数据
 *
 * 两张图谱的本体不同，返回完全独立的数据集：
 * - poet：诗人图谱 —— 以诗人为中心，含流派/祖籍/好友/父子等社会关系
 * - poem：诗词图谱 —— 使用 Neo4j 中的作品和关联节点
 * - all ：诗词图谱完整视图（等价于 poem）
 * @param {string} viewType - all | poet | poem
 * @param {string|null} focusId - 聚焦节点 id，仅对诗人图谱生效，只返回该诗人及直接相连的节点
 * @param {{author?: string, imagery?: string}} filters - 诗词图谱筛选条件
 * @returns {Promise<{nodes: Array, links: Array, categories: Array}>}
 */
export async function fetchGraph(viewType = 'all', focusId = null, filters = {}) {
  if (viewType === 'poet') {
    // 聚焦诗人图谱：只保留焦点诗人及其一跳邻居（好友/父子/兄弟/流派/祖籍）
    if (focusId && poetGraphIdSet.has(focusId)) {
      const related = new Set([focusId])
      poetLinks.forEach(l => {
        if (l.source === focusId) related.add(l.target)
        if (l.target === focusId) related.add(l.source)
      })
      return Promise.resolve({
        // 浅拷贝节点：图谱渲染时会把加载失败的头像 avatar 置空，不能污染源数据
        nodes: poetNodes.filter(n => related.has(n.id)).map(n => ({ ...n })),
        links: poetLinks.filter(l => l.source === focusId || l.target === focusId),
        categories: POET_CATEGORIES,
        focused: true
      })
    }

    // 总图只展示诗人及诗人之间的关系，属性节点在聚焦后展示
    return Promise.resolve({
      nodes: poetNodes.filter(n => n.label === 'Poet').map(n => ({ ...n })),
      links: poetLinks.filter(l => poetGraphIdSet.has(l.source) && poetGraphIdSet.has(l.target)),
      categories: POET_CATEGORIES.filter(c => c.key === 'Poet'),
      focused: false
    })
  }

  return getJson('/api/graph', { ...filters, limit: 10 })
}

/**
 * 获取诗人列表（含简介与作品数），支持按姓名/朝代搜索
 * @param {string} keyword - 搜索关键词，可为空
 * @returns {Promise<Array>}
 */
export async function fetchPoets(keyword = '') {
  const kw = keyword.trim().toLowerCase()
  return Promise.resolve(
    Object.entries(poetDetails)
      .filter(([, d]) => !kw || d.name.toLowerCase().includes(kw) || d.dynasty.includes(kw))
      .map(([id, d]) => {
        const workCount = links.filter(l => l.source === id && l.value === '创作').length
        const relationCount = poetLinks.filter(l => l.source === id || l.target === id).length
        return { id, ...d, workCount, relationCount }
      })
  )
}

/**
 * 获取诗词列表，支持按标题或作者搜索。
 * @param {string} keyword - 搜索关键词，可为空
 * @returns {Promise<Array>}
 */
export function fetchPoems(keyword = '', options = {}) {
  return getJson('/api/poems', { keyword: keyword.trim(), ...options })
}

export function fetchPoem(id) {
  return getJson(`/api/poems/${encodeURIComponent(id)}`)
}

export function fetchPoetWorks(node) {
  if (node.label !== 'Poet' || !node.dynasty) return Promise.resolve([])
  return fetchPoems('', { author: node.name, dynasty: node.dynasty, limit: 8 })
}

export function getDemoPoem(id) {
  const poem = poemDetails[id]
  return poem ? { id, ...poem, appreciation: poemAppreciation[id] || '' } : null
}

/**
 * 通过后端调用 DeepSeek，最多携带最近 6 轮对话。
 */
export async function askQuestion(question, history = []) {
  let response
  try {
    response = await fetch('/api/qa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: question.trim(), history: history.slice(-12) }),
      signal: AbortSignal.timeout(75000)
    })
  } catch (error) {
    if (error.name === 'TimeoutError') throw new Error('回答超时，请稍后重试。')
    throw new Error('无法连接问答服务，请检查网络及后端是否已启动。')
  }
  const body = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(typeof body?.detail === 'string' ? body.detail : `问答请求失败（${response.status}）`)
  }
  if (typeof body?.answer !== 'string' || !body.answer.trim()) {
    throw new Error('问答服务返回异常，请重试。')
  }
  return body
}

/**
 * 调用后端大模型创作一首诗词。
 * @param {{form?: string, genre?: string, theme?: string, imagery?: string[], style?: string}} options
 * @returns {Promise<{title: string, genre: string, content: string, appreciation: string, imagery: string[]}>}
 */
export async function composePoem(options = {}) {
  const payload = {
    form: options.form || '诗',
    genre: options.genre || '七言绝句',
    theme: (options.theme || '').trim(),
    imagery: Array.isArray(options.imagery) ? options.imagery : [],
    style: (options.style || '').trim()
  }
  let response
  try {
    response = await fetch('/api/compose', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(150000)
    })
  } catch (error) {
    if (error.name === 'TimeoutError') throw new Error('创作超时，请稍后重试。')
    throw new Error('无法连接创作服务，请检查网络及后端是否已启动。')
  }
  const body = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(typeof body?.detail === 'string' ? body.detail : `创作请求失败（${response.status}）`)
  }
  if (typeof body?.content !== 'string' || !body.content.trim()) {
    throw new Error('创作服务返回异常，请重试。')
  }
  return body
}

/**
 * 查询诗人图谱中某节点的关系列表
 * @param {Object} node - 点击的节点，含 id / label / name
 * @returns {Promise<{bio: string|null, relations: Array<{type: string, target: string}>}>}
 */
export async function fetchPoetDetail(node) {
  // 一跳邻居：所有节点通用——诗人显示「关联关系」，题材/体裁/流派等显示「关联节点」
  const relations = poetLinks
    .filter(l => l.source === node.id || l.target === node.id)
    .map(l => {
      const otherId = l.source === node.id ? l.target : l.source
      const other = poetNodes.find(n => n.id === otherId)
      return { type: l.value, target: other?.name || otherId, label: other?.label || '' }
    })

  if (node.label !== 'Poet') {
    // 非诗人节点没有人物简介，但提供连接到该实体的其他节点
    return { bio: null, life: null, bioSource: null, relations }
  }

  // 完整人物简介来自本地详情分片（古墨书 / 维基等真实数据），按需加载
  const { loadPoetDetail } = await import('./poets.js')
  let full = null
  try {
    full = await loadPoetDetail(node.id)
  } catch (e) {
    full = null
  }
  const life = full?.life || null
  // 详情分片里 bio 通常是 life 的开头，两者内容重复；
  // 有完整生平时不展示 bio，避免小卡里同一段文字出现两遍。
  // 无生平时回退到手写简介（poetGraphBios）作为兜底。
  const bio = life
    ? null
    : (full?.bio || poetGraphBios[node.id] || poetDetails[node.id]?.bio || null)
  const bioSource = full?.bioSource || null

  return { bio, life, bioSource, relations }
}

/**
 * 查询诗人完整详情（人物简介、主要成就、艺术特点、主要作品）
 * @param {string} id - 诗人节点 id，例如 p1
 * @returns {Promise<Object|null>}
 */
export async function fetchPoetFullDetail(id) {
  const detail = poetDetails[id]
  if (!detail) return Promise.resolve(null)

  return Promise.resolve({ id, ...detail })
}

/**
 * 根据点击的节点查找相关诗词详情
 * @param {Object} node - ECharts 点击返回的节点数据，含 id / label / name
 * @returns {Promise<Array>}
 */
export async function fetchPoemsByNode(node) {
  if (node.label === 'Poem') {
    return [await fetchPoem(node.id)]
  }
  return fetchPoems('', { nodeId: node.id, limit: 12 })
}

/** 诗人图谱里可按标签检索的节点类型 */
const TAG_NODE_LABELS = new Set([
  'Theme', 'Carrier', 'Expression', 'Style', 'Form', 'Season',
  'Festival', 'Plant', 'Animal', 'Place', 'Emotion', 'Role',
  'Life', 'Cipai', 'Tag', 'School', 'Origin', 'Genre'
])

/**
 * 诗人图谱中点击代表作 / 题材 / 标签时，从本地 64k 索引取关联诗词。
 * 代表作按「标题 + 诗人」定位，其余按赏析标签体系检索，与诗人卡片跳转一致。
 * @param {Object} node - 图谱节点，含 label / name / poet
 * @param {number} [limit] - 返回条数
 * @returns {Promise<Array<{id:string,title:string,author:string,dynasty:string,content:string}>>}
 */
export async function fetchPoemsByGraphNode(node, limit = 8) {
  const name = (node.name || '').trim()
  if (!name) return []
  const poet = (node.poet || '').trim()

  let items = []
  if (node.label === 'Work') {
    items = await findPoemsByTitle(name, poet)
  } else if (node.tag || TAG_NODE_LABELS.has(node.label)) {
    const res = await findPoemsByTopic(name, poet ? { author: poet } : {})
    items = res?.list || []
  }
  if (!items.length) return []

  const picked = items.slice(0, limit)
  const contents = await loadPoemContents(picked.map(p => p.id))
  return picked.map(p => ({
    id: p.id,
    title: p.t,
    author: p.a,
    dynasty: p.d,
    content: contents[p.id] || ''
  }))
}
