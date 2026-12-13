/**
 * 数据访问层
 *
 * 当前从 mock 数据读取，让页面可以先跑通。
 * 等 C 的 Neo4j + 后端接口就绪后，只需把下面函数内部
 * 换成 fetch 调用即可，组件层无需改动。
 *
 * 预期对接的 4 个接口（对应 PPT 第 8 页四类 Cypher 查询）：
 * - GET /api/poet/:name       某诗人的全部作品
 * - GET /api/imagery/:name    某意象对应的所有诗词
 * - GET /api/theme/:name      某题材下的诗人分布
 * - GET /api/dynasty/:name    朝代-诗人-诗词层级展开
 */

import {
  nodes,
  links,
  CATEGORIES,
  poemDetails,
  poetDetails,
  poemAppreciation,
  qaPairs
} from '../data/mockGraph.js'

// 诗人图谱：节点 id 复用诗人库真实 id（如 P0002），与 PoetLibrary 对齐
import {
  poetNodes,
  poetLinks,
  POET_CATEGORIES,
  poetGraphBios
} from '../data/poetGraph.js'

// 诗人图谱节点关联作品：走本地 64k 索引，与诗人卡片跳转同源
import { findPoemsByTitle, findPoemsByTopic, loadPoemContents, loadPoemIndex } from './poems.js'

/** 诗人图谱中收录了关系数据的诗人 id 集合 */
const poetGraphIdSet = new Set(
  poetNodes.filter(n => n.label === 'Poet').map(n => n.id)
)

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
 * - poem：诗词图谱 —— 严格对齐开题报告的 5 类实体 + 5 条核心关系
 * - all ：诗词图谱完整视图（等价于 poem）
 * @param {string} viewType - all | poet | poem
 * @param {string|null} focusId - 聚焦节点 id，仅对诗人图谱生效，只返回该诗人及直接相连的节点
 * @returns {Promise<{nodes: Array, links: Array, categories: Array}>}
 */
export async function fetchGraph(viewType = 'all', focusId = null) {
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
        links: poetLinks.filter(l => related.has(l.source) && related.has(l.target)),
        categories: POET_CATEGORIES,
        focused: true
      })
    }

    // 未指定焦点，或该诗人尚未收录关系数据时，展示完整诗人图谱
    return Promise.resolve({
      nodes: poetNodes.map(n => ({ ...n })),
      links: poetLinks,
      categories: POET_CATEGORIES,
      focused: false
    })
  }

  // 诗词图谱：opening report 5 类实体 + 名句（第 5 条关系样例）
  return Promise.resolve({
    nodes,
    links,
    categories: CATEGORIES
  })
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
 * 获取诗词列表（含赏析），支持按标题/作者搜索
 * @param {string} keyword - 搜索关键词，可为空
 * @returns {Promise<Array>}
 */
export async function fetchPoems(keyword = '') {
  const kw = keyword.trim().toLowerCase()
  return Promise.resolve(
    Object.entries(poemDetails)
      .filter(([, d]) => !kw || d.title.toLowerCase().includes(kw) || d.author.toLowerCase().includes(kw))
      .map(([id, d]) => ({ id, ...d, appreciation: poemAppreciation[id] || '' }))
  )
}

/**
 * 诗词问答：基于预设问答对做关键词匹配
 *
 * 后续可替换为 LLM 接口：把问题转成 Cypher 查询 Neo4j 后生成答案。
 * @param {string} question - 用户问题
 * @returns {Promise<{answer: string, relatedPoemId: string|null}>}
 */
export async function askQuestion(question) {
  const q = question.trim()
  let best = null
  let bestScore = 0

  qaPairs.forEach(pair => {
    // 简单匹配：统计问题中包含的关键词数量
    const keys = pair.question.replace(/[？?，,。《》""]/g, '').split(/\s+|写过|哪些|什么|有哪些/)
    let score = 0
    keys.forEach(k => {
      if (k.length >= 2 && q.includes(k)) score += k.length
    })
    // 直接问法特判
    if (q.includes(pair.question.replace(/[？?]/g, ''))) score += 10
    if (score > bestScore) {
      bestScore = score
      best = pair
    }
  })

  if (best && bestScore > 0) {
    return Promise.resolve({ answer: best.answer, relatedPoemId: best.relatedPoemId })
  }

  return Promise.resolve({
    answer: '这个问题我暂时无法回答。你可以试试问我："李白写过哪些诗？""哪些诗词包含月意象？"或"思乡题材有哪些作品？"',
    relatedPoemId: null
  })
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
  const result = []

  if (node.label === 'Poem') {
    const detail = poemDetails[node.id]
    if (detail) result.push(detail)
    return Promise.resolve(result)
  }

  const poemIds = links
    .filter(link => link.source === node.id || link.target === node.id)
    .map(link => (link.source === node.id ? link.target : link.source))
    .filter(id => nodes.find(n => n.id === id)?.label === 'Poem')

  poemIds.forEach(id => {
    const detail = poemDetails[id]
    if (detail) result.push(detail)
  })

  return Promise.resolve(result)
}

/** 诗人图谱里可按标签检索的节点类型 */
const TAG_NODE_LABELS = new Set([
  'Theme', 'Carrier', 'Expression', 'Style', 'Form', 'Season',
  'Festival', 'Plant', 'Animal', 'Place', 'Emotion', 'Role',
  'Life', 'Cipai', 'Tag', 'School', 'Origin', 'Genre'
])

/**
 * 诗人图谱中点击诗人 / 代表作 / 题材 / 标签时，从本地 64k 索引取关联诗词。
 * @param {Object} node - 图谱节点，含 label / name / poet
 * @param {number} [limit] - 返回条数
 * @returns {Promise<Array<{id:string,title:string,author:string,dynasty:string,content:string}>>}
 */
export async function fetchPoemsByGraphNode(node, limit = 8) {
  const name = (node.name || '').trim()
  if (!name) return []
  const poet = (node.poet || '').trim()

  let items = []
  if (node.label === 'Poet') {
    const index = await loadPoemIndex()
    items = index.filter(p => p.a === name)
  } else if (node.label === 'Work') {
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
