<script setup>
import { ref, computed, onBeforeUnmount, onMounted, watch, nextTick } from 'vue'
import { fetchPoem } from '../api/index.js'
import {
  searchPoemIndex, loadPoemContents, loadPoemAppreciation,
  loadPoemIndex, findPoemsByTopic, findPoemsByTitle, findPoemsByCipai,
  loadPoemPinyin
} from '../api/poems.js'

const props = defineProps({
  // 来自诗人库的跳转条件：{ mode:'title'|'tag'|'cipai', author, title?, topic?, label?, key }
  query: { type: Object, default: null },
  demoPoem: { type: Object, default: null }
})
const emit = defineEmits(['clear-query', 'view-graph'])

const keyword = ref('')
const allMatched = ref([])        // 当前关键词/筛选后的索引
const total = ref(0)
const page = ref(1)
const pageSize = 20
const contents = ref({})          // id -> 正文
const expandedId = ref(null)
const appCache = ref({})          // id -> 赏析数据 or null
const pinyinCache = ref({})        // id -> [{zi,py}, ...]
const showPinyin = ref(false)      // 是否显示逐字拼音
const loading = ref(false)
const relationId = ref(null)
const relationDetails = ref({})
const relationErrors = ref({})
const relationLoading = ref({})

async function toggleRelations(id) {
  relationId.value = relationId.value === id ? null : id
  if (!relationId.value || relationDetails.value[id] || relationLoading.value[id]) return
  relationLoading.value[id] = true
  relationErrors.value[id] = ''
  try {
    relationDetails.value[id] = await fetchPoem(id)
  } catch (error) {
    relationErrors.value[id] = error.message
  } finally {
    relationLoading.value[id] = false
  }
}

// 诗人库带入的筛选条件（null 表示全库浏览）
const filter = ref(null)          // {mode, author, topic, title, label, tags, fallback}
const listRef = ref(null)

const pageCount = computed(() => Math.max(1, Math.ceil(total.value / pageSize)))
const currentList = computed(() => {
  const start = (page.value - 1) * pageSize
  return allMatched.value.slice(start, start + pageSize)
})

/**
 * 加载当前页涉及诗的正文
 */
async function loadPageContents() {
  const ids = currentList.value.map(p => p.id)
  if (!ids.length) return
  loading.value = true
  try {
    const map = await loadPoemContents(ids)
    contents.value = { ...contents.value, ...map }
    // 仅当拼音开启时按需加载当前页拼音（分片较大，避免默认流量浪费）
    if (showPinyin.value) {
      const py = await loadPoemPinyin(ids)
      pinyinCache.value = { ...pinyinCache.value, ...py }
    }
  } finally {
    loading.value = false
  }
}

/**
 * 切换逐字拼音显示（首次开启时按需加载当前页拼音）
 */
async function togglePinyin() {
  showPinyin.value = !showPinyin.value
  if (showPinyin.value) {
    const ids = currentList.value.map(p => p.id).filter(id => !(id in pinyinCache.value))
    if (ids.length) {
      const py = await loadPoemPinyin(ids)
      pinyinCache.value = { ...pinyinCache.value, ...py }
    }
  }
}

/**
 * 搜索（在本地索引中过滤）
 */
async function doSearch() {
  if (filter.value) {
    filter.value = null
    emit('clear-query')
  }
  const { list, total: t } = await searchPoemIndex(keyword.value)
  allMatched.value = list
  total.value = t
  page.value = 1
  await loadPageContents()
}

/**
 * 展开/收起赏析（首次展开时按需加载）
 * @param {string} id - 诗词 id
 */
async function toggle(id) {
  if (expandedId.value === id) {
    expandedId.value = null
    return
  }
  expandedId.value = id
  if (!(id in appCache.value)) {
    const data = await loadPoemAppreciation(id)
    appCache.value = { ...appCache.value, [id]: data }
  }
}

function goPage(p) {
  if (p < 1 || p > pageCount.value) return
  page.value = p
  expandedId.value = null
  loadPageContents()
}

/**
 * 应用诗人库带入的跳转条件：代表作（标题）或 题材（标签）
 * @param {Object} q - { mode, author, title, topic, label }
 */
async function applyQuery(q) {
  if (!q || !q.mode) return
  suppressing = true
  keyword.value = ''
  suppressing = false
  loading.value = true
  let list = []
  let tags = []
  let fallback = false

  try {
    if (q.mode === 'title') {
      list = await findPoemsByTitle(q.title, q.author)
    } else if (q.mode === 'cipai') {
      const res = await findPoemsByCipai(q.topic, q.author)
      list = res.list
      fallback = !!q.author && !res.byAuthor && res.list.length > 0
    } else {
      const res = await findPoemsByTopic(q.topic, { author: q.author })
      list = res.list
      tags = res.tags
      fallback = !!q.author && !res.byAuthor && res.list.length > 0
    }
  } finally {
    loading.value = false
  }

  filter.value = { ...q, tags, fallback }
  allMatched.value = list
  total.value = list.length
  page.value = 1
  expandedId.value = null

  const target = list[0]
  await loadPageContents()

  if (target) {
    await nextTick()
    if (target.hasApp) toggle(target.id)
    await nextTick()
    focusCard(target.id)
  }
}

/**
 * 滚动到目标诗卡片
 * @param {string} id - 诗词 id
 */
function focusCard(id) {
  const el = listRef.value?.querySelector(`[data-poem-id="${id}"]`)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

/**
 * 清除诗人库带入的筛选，回到全库
 */
async function clearFilter() {
  filter.value = null
  keyword.value = ''
  await doSearch()
  emit('clear-query')
}

// 搜索框改动即退出诗人库筛选状态，恢复全库搜索
let suppressing = false
let kwTimer = null

// 诗人库每次跳转都会变更 query.key，确保重复点击同一条件也能生效
watch(() => props.query, q => applyQuery(q), { immediate: true })

watch(keyword, v => {
  if (suppressing) return
  if (!v.trim() && filter.value) return
  if (filter.value) {
    filter.value = null
    emit('clear-query')
  }
  clearTimeout(kwTimer)
  kwTimer = setTimeout(doSearch, 150)
})

onMounted(async () => {
  await loadPoemIndex()
  if (!props.query) await doSearch()
})
onBeforeUnmount(() => clearTimeout(kwTimer))
</script>

<template>
  <div class="library">
    <div class="toolbar">
      <div>
        <h2 class="page-title">诗词库</h2>
        <p class="page-sub">
          <template v-if="filter">筛选出 {{ total }} 首 · 鉴赏与赏析</template>
          <template v-else-if="keyword.trim()">搜索结果 {{ total }} 首</template>
          <template v-else>全唐诗 {{ total }} 首 · 鉴赏与赏析</template>
        </p>
      </div>
      <div class="toolbar-right">
        <button
          class="pinyin-toggle"
          :class="{ active: showPinyin }"
          @click="togglePinyin"
          title="显示/隐藏逐字拼音"
        >拼音</button>
        <div class="search-box">
          <input
            v-model="keyword"
            type="text"
            placeholder="搜索标题或作者..."
          />
          <span class="search-icon">⌕</span>
        </div>
      </div>
    </div>

    <article v-if="demoPoem" class="poem-card demo-poem">
      <p class="poem-meta">问答示例 · {{ demoPoem.dynasty }} · {{ demoPoem.author }}</p>
      <h3 class="poem-title">{{ demoPoem.title }}</h3>
      <p class="poem-content">{{ demoPoem.content }}</p>
      <p>{{ demoPoem.appreciation }}</p>
    </article>

    <!-- 诗人库带入的筛选条件 -->
    <div v-if="filter" class="filter-bar">
      <span class="filter-from">来自诗人库</span>
      <span class="filter-chip">{{ filter.label }}</span>
      <span v-if="filter.tags && filter.tags.length" class="filter-tags">
        匹配题材标签：{{ filter.tags.slice(0, 4).join('、') }}<template v-if="filter.tags.length > 4"> 等 {{ filter.tags.length }} 个</template>
      </span>
      <span v-if="filter.fallback" class="filter-warn">
        {{ filter.author }} 名下暂无该{{ filter.mode === 'cipai' ? '词牌' : '题材' }}作品，已展示全库该{{ filter.mode === 'cipai' ? '词牌' : '题材' }}
      </span>
      <button class="filter-clear" @click="clearFilter">清除筛选 ×</button>
    </div>

    <p v-if="!loading && currentList.length === 0" class="empty">
      <template v-if="filter">
        没有找到对应的诗{{ filter.mode === 'tag' ? '歌（该题材可能尚无赏析标签）' : (filter.mode === 'cipai' ? '（诗题中未出现该词牌）' : '') }}
      </template>
      <template v-else>未找到匹配的诗词</template>
    </p>

    <div ref="listRef" class="poem-list">
      <article
        v-for="poem in currentList"
        :key="poem.id"
        class="poem-card"
        :data-poem-id="poem.id"
      >
        <div class="poem-head">
          <div class="poem-head-body">
            <h3 class="poem-title">{{ poem.t }}</h3>
            <p class="poem-meta">{{ poem.d }} · {{ poem.a }}</p>
          </div>
          <div class="poem-actions">
            <button class="toggle-btn" @click="toggleRelations(poem.id)">
              {{ relationId === poem.id ? '收起关联' : '查看关联' }}
            </button>
            <button
              v-if="poem.hasApp"
              class="toggle-btn"
              @click="toggle(poem.id)"
            >
              {{ expandedId === poem.id ? '收起' : '赏析' }}
            </button>
          </div>
        </div>

        <!-- 开启拼音：逐字 ruby 注音；关闭：纯原文 -->
        <p v-if="showPinyin" class="poem-content poem-content-py">
          <template v-if="pinyinCache[poem.id]">
            <template v-for="(item, i) in pinyinCache[poem.id]" :key="i">
              <ruby v-if="item.py">{{ item.zi }}<rt>{{ item.py }}</rt></ruby><template v-else>{{ item.zi }}</template>
            </template>
          </template>
          <template v-else>{{ contents[poem.id] || '加载中…' }}</template>
        </p>
        <p v-else class="poem-content">{{ contents[poem.id] || '加载中…' }}</p>

        <div v-if="relationId === poem.id" class="appreciation">
          <p v-if="relationLoading[poem.id]" role="status">正在查询图谱…</p>
          <p v-else-if="relationErrors[poem.id]" role="alert">{{ relationErrors[poem.id] }}</p>
          <template v-else-if="relationDetails[poem.id]">
            <p v-if="relationDetails[poem.id].imagery.length">
              意象 · {{ relationDetails[poem.id].imagery.join('、') }}
            </p>
            <p v-if="relationDetails[poem.id].themes.length">
              题材 · {{ relationDetails[poem.id].themes.map(tag => `${tag.name}（${tag.reviewStatus}）`).join('、') }}
            </p>
            <p v-if="relationDetails[poem.id].collections.length">
              诗集 · {{ relationDetails[poem.id].collections.join('、') }}
            </p>
            <button class="toggle-btn" @click="emit('view-graph', relationDetails[poem.id])">
              查看这首诗的图谱
            </button>
          </template>
        </div>

        <div v-if="expandedId === poem.id" class="appreciation">
          <template v-if="!(poem.id in appCache)">
            <p class="appreciation-text">赏析加载中…</p>
          </template>
          <template v-else-if="appCache[poem.id]">
            <div v-if="appCache[poem.id].tg && appCache[poem.id].tg.length" class="tags">
              <span v-for="(tag, i) in appCache[poem.id].tg" :key="i" class="tag">{{ tag }}</span>
            </div>
            <template v-if="appCache[poem.id].tr">
              <p class="appreciation-label">译文</p>
              <p class="appreciation-text">{{ appCache[poem.id].tr }}</p>
            </template>
            <template v-if="appCache[poem.id].ap">
              <p class="appreciation-label">赏析</p>
              <p class="appreciation-text">{{ appCache[poem.id].ap }}</p>
            </template>
            <template v-if="appCache[poem.id].no && appCache[poem.id].no.length">
              <p class="appreciation-label">注释</p>
              <p class="appreciation-text">
                <span v-for="(n, i) in appCache[poem.id].no" :key="i" class="note-item">
                  <b>{{ n.w }}</b>：{{ n.m }}<span v-if="i < appCache[poem.id].no.length - 1">；</span>
                </span>
              </p>
            </template>
            <p class="app-source">赏析由 AI 辅助生成，仅供参考</p>
          </template>
          <template v-else>
            <p class="appreciation-text">暂无赏析</p>
          </template>
        </div>
      </article>
    </div>

    <div v-if="pageCount > 1" class="pager">
      <button class="page-btn" :disabled="page === 1" @click="goPage(page - 1)">上一页</button>
      <span class="page-info">{{ page }} / {{ pageCount }}</span>
      <button class="page-btn" :disabled="page === pageCount" @click="goPage(page + 1)">下一页</button>
    </div>
  </div>
</template>

<style scoped>
.poem-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px; }
.demo-poem { margin-bottom: 16px; }
.library {
  padding: 24px 28px;
  overflow-y: auto;
  height: 100%;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.page-title {
  font-size: 20px;
  font-weight: 500;
}

.page-sub {
  font-size: 12px;
  color: var(--muted-foreground);
  margin-top: 6px;
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pinyin-toggle {
  padding: 9px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--card);
  color: var(--muted-foreground);
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.15s ease;
}

.pinyin-toggle:hover {
  border-color: var(--foreground);
  color: var(--foreground);
}

.pinyin-toggle.active {
  background: var(--foreground);
  border-color: var(--foreground);
  color: var(--background);
}

.search-box {
  position: relative;
}

.search-box input {
  width: 240px;
  padding: 9px 32px 9px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--card);
  color: var(--foreground);
  font-size: 13px;
  font-family: inherit;
  outline: none;
}

.search-box input:focus {
  border-color: var(--foreground);
}

.search-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--muted-foreground);
  font-size: 16px;
}

.poem-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 760px;
  margin: 0 auto;
}

.poem-card {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 18px 20px;
  background: var(--card);
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin: -6px auto 18px;
  padding: 10px 14px;
  border: 1px dashed var(--border);
  border-radius: 10px;
  background: var(--secondary);
  max-width: 760px;
}

.filter-from {
  font-size: 11px;
  color: var(--muted-foreground);
}

.filter-chip {
  font-size: 12px;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(138, 90, 43, 0.1);
  border: 1px solid rgba(138, 90, 43, 0.3);
  color: #8a5a2b;
}

.filter-tags,
.filter-warn {
  font-size: 11px;
  color: var(--muted-foreground);
}

.filter-warn {
  color: #a0602c;
}

.filter-clear {
  margin-left: auto;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--card);
  color: var(--foreground);
  font-size: 11px;
  padding: 4px 10px;
  cursor: pointer;
  font-family: inherit;
}

.filter-clear:hover {
  background: rgba(138, 90, 43, 0.1);
}

/* 诗题和作者居中，操作按钮独占一行。 */
.poem-head {
  position: relative;
  text-align: center;
  margin-bottom: 12px;
}

.poem-head-body {
  padding: 0 56px;
}

.poem-title {
  font-size: 19px;
  font-weight: 500;
}

.poem-meta {
  font-size: 13px;
  color: var(--muted-foreground);
  margin-top: 4px;
}

.toggle-btn {
  border: 1px solid var(--border);
  border-radius: 6px;
  background: transparent;
  color: var(--foreground);
  font-size: 12px;
  padding: 5px 12px;
  cursor: pointer;
  font-family: inherit;
  flex-shrink: 0;
}

.toggle-btn:hover {
  background: var(--secondary);
}

.poem-content {
  font-size: 16px;
  line-height: 2;
  color: var(--foreground);
  white-space: pre-line;
  text-align: center;
}

/* 逐字拼音注音排版：加大行距给 <rt> 留空间 */
.poem-content-py {
  line-height: 2.6;
}

.poem-content-py ruby {
  ruby-position: over;
  margin: 0 1px;
}

.poem-content-py rt {
  font-size: 0.68em;
  color: var(--muted-foreground);
  font-weight: 400;
  letter-spacing: 0;
}

.appreciation {
  margin-top: 14px;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--secondary);
}

.appreciation-label {
  font-size: 13px;
  font-weight: 600;
  margin: 10px 0 6px;
}

.appreciation-label:first-child {
  margin-top: 0;
}

.appreciation-text {
  font-size: 14px;
  line-height: 1.85;
  color: var(--muted-foreground);
}

.note-item b {
  color: var(--foreground);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}

.tag {
  font-size: 12px;
  padding: 2px 9px;
  border-radius: 10px;
  background: var(--card);
  color: var(--muted-foreground);
  border: 1px solid var(--border);
}

.app-source {
  font-size: 11px;
  color: var(--muted-foreground);
  margin-top: 10px;
  opacity: 0.7;
}

.pager {
  display: flex;
  align-items: center;
  gap: 16px;
  justify-content: center;
  margin: 24px auto 8px;
  max-width: 760px;
}

.page-btn {
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--card);
  color: var(--foreground);
  font-size: 13px;
  padding: 6px 16px;
  cursor: pointer;
  font-family: inherit;
}

.page-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.page-info {
  font-size: 13px;
  color: var(--muted-foreground);
}

.empty {
  color: var(--muted-foreground);
  font-size: 13px;
  padding: 40px 0;
  text-align: center;
}
</style>
