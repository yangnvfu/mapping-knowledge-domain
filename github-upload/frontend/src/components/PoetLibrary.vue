<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { loadPoetIndex, searchPoets, loadPoetDetail } from '../api/poets.js'
import { hasPoetRelations } from '../api/index.js'
import { resolvePoetPoemLinks } from '../api/poems.js'

const emit = defineEmits(['view-graph', 'open-poem'])

const keyword = ref('')
const allPoets = ref([])
const results = ref([])
const visibleCount = ref(60)
const loading = ref(true)
const detail = ref(null)
const detailLoading = ref(false)
// 代表作 / 题材的可跳转状态（打开详情后异步计算，未算完时为 null）
const links = ref(null)
// 头像文件被删除/损坏时加载失败的诗人 id，加载失败后回退显示姓氏首字
const brokenAvatars = ref(new Set())

/** 当前可见的诗人（分页显示，避免一次渲染上千卡片） */
const visiblePoets = computed(() => results.value.slice(0, visibleCount.value))
const hasMore = computed(() => results.value.length > visibleCount.value)

/**
 * 首次加载：拉全量索引，本地搜索零延迟
 */
onMounted(async () => {
  loading.value = true
  allPoets.value = await loadPoetIndex()
  results.value = allPoets.value
  loading.value = false
})

/**
 * 关键词变化时本地过滤
 */
let searchTimer = null
watch(keyword, () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(async () => {
    visibleCount.value = 60
    results.value = await searchPoets(keyword.value, 3000)
  }, 120)
})

/**
 * 加载更多
 */
function loadMore() {
  visibleCount.value += 60
}

/**
 * 查看某诗人在诗人图谱中的关联
 * @param {Object} poet - 诗人数据
 */
function viewGraph(poet) {
  emit('view-graph', poet)
}

/**
 * 判断诗人是否在诗人图谱中收录了关系数据
 * @param {Object} poet - 诗人
 * @returns {boolean}
 */
function hasGraph(poet) {
  return !!poet && hasPoetRelations(poet.id)
}

/**
 * 打开诗人详情弹窗（按需拉取分片）
 * @param {Object} poet - 索引中的诗人条目
 */
async function viewDetail(poet) {
  detailLoading.value = true
  links.value = null
  const full = await loadPoetDetail(poet.id)
  detail.value = full || poet
  detailLoading.value = false
  // 详情立刻可用，可跳转状态异步补齐，避免弹窗等待 2MB 索引
  resolvePoetPoemLinks(detail.value)
    .then(res => { links.value = res })
    .catch(() => { links.value = { available: false, works: {}, topics: {} } })
}

function closeDetail() {
  detail.value = null
  links.value = null
}

function viewGraphFromDetail() {
  if (!detail.value) return
  emit('view-graph', detail.value)
  closeDetail()
}

/**
 * 代表作是否可在诗词库中定位
 * @param {string} work - 代表作标题
 * @returns {boolean}
 */
function workClickable(work) {
  return !!links.value?.works?.[work]?.ok
}

/**
 * 题材是否可在诗词库中筛出该诗人的作品
 * @param {string} topic - 题材名
 * @returns {boolean}
 */
function topicClickable(topic) {
  return !!links.value?.topics?.[topic]?.ok
}

/**
 * 只保留能在诗词库定位的代表作（无诗的不展示）
 * links 未加载完成前返回空数组，避免先显示后消失的闪烁
 */
const clickableWorks = computed(() => {
  if (!links.value || !detail.value) return []
  return (detail.value.majorWorks || []).filter(w => workClickable(w))
})

/**
 * 按语义分组后的标签：只保留能在诗词库筛出作品的项，筛不到整组隐去。
 * 这样标签区不会出现点不动的灰色按钮。
 * @returns {Array<{key:string, tags:Array<{name:string,count:number,link:boolean,mode:string}>}>}
 */
const visibleTagGroups = computed(() => {
  if (!links.value || !detail.value) return []
  const groups = detail.value.tagGroups || []
  return groups
    .map(g => {
      const tags = (g.tags || [])
        .filter(t => topicClickable(t.name))
        .map(t => ({
          name: t.name,
          count: t.count || 0,
          link: true,
          mode: g.key === '词牌' ? 'cipai' : 'tag'
        }))
      return { key: g.key, tags }
    })
    .filter(g => g.tags.length)
})

/**
 * 跳转诗词库并定位到该代表作
 * @param {string} work - 代表作标题
 */
function openWork(work) {
  if (!workClickable(work) || !detail.value) return
  emit('open-poem', {
    mode: 'title',
    author: detail.value.name,
    title: work,
    label: `${detail.value.name}《${work}》`
  })
  closeDetail()
}

/**
 * 跳转诗词库并按该诗人的该题材（或词牌）筛选
 * @param {string} topic - 题材名/词牌名
 * @param {string} [mode] - 'tag' 走赏析标签，'cipai' 走诗题匹配
 */
function openTopic(topic, mode = 'tag') {
  if (!topicClickable(topic) || !detail.value) return
  emit('open-poem', {
    mode,
    author: detail.value.name,
    topic,
    label: `${detail.value.name} · ${topic}`
  })
  closeDetail()
}

/**
 * 头像缺失时用姓氏首字占位
 * @param {Object} p - 诗人
 */
function initial(p) {
  return p && p.name ? p.name.slice(0, 1) : '诗'
}

/**
 * 头像文件加载失败（被删/损坏）时标记该诗人，后续回退显示首字
 * @param {string} id - 诗人真实 id
 */
function markAvatarBroken(id) {
  if (brokenAvatars.value.has(id)) return
  const next = new Set(brokenAvatars.value)
  next.add(id)
  brokenAvatars.value = next
}

/**
 * 生卒年显示：有年份才展示
 * @param {Object} p - 诗人
 */
function lifespan(p) {
  const b = p.birth || ''
  const d = p.death || ''
  if (b && d) return `${b}年—${d}年`
  if (b) return `${b}年生`
  if (d) return `${d}年卒`
  return ''
}

/**
 * 分期中文映射
 * @param {string} period - 英文分期
 */
function periodCn(period) {
  const map = {
    'Early Tang': '初唐', 'High Tang': '盛唐',
    'Middle Tang': '中唐', 'Late Tang': '晚唐',
    'Pre-Tang': '先唐', 'Sui Dynasty': '隋代',
    'Five Dynasties / Song': '五代宋初',
    'Five Dynasties and Ten Kingdoms': '五代十国'
  }
  return map[period] || ''
}

/** 职业中英映射（覆盖数据集中出现的全部取值） */
const OCCUPATION_CN = {
  'government official': '朝廷官员', 'poet': '诗人',
  'regional governor': '地方长官', 'military official': '武官',
  'scholar': '学者', 'vice minister': '副部长/侍郎',
  'envoy': '使节', 'minister': '部长/尚书', 'censor': '御史',
  'writer': '文学家', 'academician': '学士', 'politician': '政治家',
  'chancellor': '宰相', 'remonstrance official': '谏官',
  'drafter': '起草官', 'court official': '朝臣',
  'calligrapher': '书法家', 'librarian': '校书郎',
  'Buddhist monk': '僧人', 'editor': '编修', 'monk': '僧人',
  'administrator': '行政官', 'historian': '史学家',
  'consultant': '顾问', 'prefect': '州牧/知州', 'judge': '法官',
  'ritualist': '礼官', 'military personnel': '军人',
  'military governor': '节度使', 'educator': '教育家',
  'magistrate': '县令', 'recorder': '记录官', 'registrar': '主簿',
  'painter': '画家', 'official': '官员', 'general': '将军',
  'Daoist priest': '道士', 'author': '作家', 'ruler': '君主',
  'diplomat': '外交官', 'philosopher': '哲学家', 'recluse': '隐士',
  'economist': '经济学家', 'monarch': '君主', 'daoshi': '道士',
  'civil servant': '文官', 'governor': '太守', 'aristocrat': '贵族',
  'bureaucrat': '官僚', 'cartographer': '地图学家', 'essayist': '散文家',
  'physician': '医师', 'empress consort': '皇后', 'military commander': '军事统帅',
  'sovereign': '君主', 'linguist': '语言学家', 'academic': '学者',
  'songwriter': '词曲作者', 'novelist': '小说家', 'playwright': '剧作家',
  'screenwriter': '编剧', 'lyricist': '词人', 'musician': '音乐家',
  'military officer': '军官', 'rebel': '反叛者', 'pharmacologist': '药物学家',
  'performing artist': '表演艺术家', 'pallbearer': '扶灵者',
  'empress regnant': '女皇', 'Qing literati': '清代文人', 'eunuch': '宦官',
  'maiko': '舞伎', 'emperor': '皇帝', "children's writer": '儿童文学作家',
  'collector of fairy tales': '童话收集者', 'hermit': '隐士',
  'dancer': '舞蹈家', 'Taoist nun': '道姑', 'architect': '建筑师',
  'translator': '翻译家', 'concubine': '妃嫔', 'favourite': '宠臣',
  'astronomer': '天文学家', 'farmer': '农夫'
}

/**
 * 职业列表转中文，去重后返回
 * @param {Array<string>} occupations - 英文职业数组
 * @returns {Array<string>}
 */
function occupationCnList(occupations) {
  if (!occupations || !occupations.length) return []
  const seen = new Set()
  const result = []
  for (const o of occupations) {
    const cn = OCCUPATION_CN[o] || o
    if (!seen.has(cn)) { seen.add(cn); result.push(cn) }
  }
  return result
}
</script>

<template>
  <div class="library">
    <div class="toolbar">
      <div>
        <h2 class="page-title">诗人库</h2>
        <p class="page-sub">
          唐代诗人 {{ allPoets.length }} 位 · 搜索姓名即可查看详情
        </p>
      </div>
      <div class="search-box">
        <input
          v-model="keyword"
          type="text"
          placeholder="搜索诗人姓名，如 李白、劉禹錫..."
        />
        <span class="search-icon">⌕</span>
      </div>
    </div>

    <p v-if="loading" class="empty">正在加载诗人数据...</p>
    <p v-else-if="results.length === 0" class="empty">未找到匹配的诗人</p>

    <div class="card-grid">
      <article
        v-for="poet in visiblePoets"
        :key="poet.id"
        class="poet-card"
        :class="{ 'is-thin': poet.tier === 3 }"
      >
        <div class="card-head">
          <div class="avatar">
            <img
              v-if="poet.avatar && !brokenAvatars.has(poet.id)"
              :src="poet.avatar"
              :alt="`${poet.name}画像`"
              referrerpolicy="no-referrer"
              loading="lazy"
              decoding="async"
              @error="markAvatarBroken(poet.id)"
            />
            <span v-else class="avatar-fallback">{{ initial(poet) }}</span>
          </div>
          <div class="head-info">
            <h3 class="poet-name">{{ poet.name }}</h3>
            <p class="poet-meta">
              {{ poet.dynasty }}<template v-if="periodCn(poet.period)"> · {{ periodCn(poet.period) }}</template>
              <template v-if="poet.title"> · {{ poet.title }}</template>
            </p>
          </div>
        </div>

        <p class="poet-bio">{{ poet.summary || '暂无简介' }}</p>

        <div v-if="poet.genres && poet.genres.length" class="card-genres">
          <span
            v-for="g in poet.genres.slice(0, 3)"
            :key="g.name"
            class="genre-chip"
          >{{ g.name }}</span>
        </div>

        <div class="card-foot">
          <span class="life">
            <template v-if="lifespan(poet)">{{ lifespan(poet) }}</template>
            <template v-else>生卒不详</template>
            · {{ poet.poemCount }} 首
          </span>
          <div class="card-actions">
            <button
              v-if="hasGraph(poet)"
              class="graph-btn"
              @click="viewGraph(poet)"
            >
              知识图谱
            </button>
            <button class="detail-btn" @click="viewDetail(poet)">查看详情</button>
          </div>
        </div>
      </article>
    </div>

    <div v-if="hasMore" class="more-wrap">
      <button class="more-btn" @click="loadMore">
        加载更多（还有 {{ results.length - visibleCount }} 位）
      </button>
    </div>

    <!-- 详情弹窗 -->
    <div v-if="detail" class="detail-overlay" @click.self="closeDetail">
      <section class="detail-modal" role="dialog" aria-modal="true">
        <button class="close-btn" aria-label="关闭详情" @click="closeDetail">×</button>

        <header class="detail-header">
          <div class="detail-avatar">
            <img
              v-if="detail.avatar && !brokenAvatars.has(detail.id)"
              :src="detail.avatar"
              :alt="`${detail.name}画像`"
              referrerpolicy="no-referrer"
              decoding="async"
              @error="markAvatarBroken(detail.id)"
            />
            <span v-else class="avatar-fallback big">{{ initial(detail) }}</span>
          </div>
          <div class="detail-head-info">
            <h2>{{ detail.name }}</h2>
            <p class="detail-meta">
              {{ detail.dynasty }}
              <template v-if="periodCn(detail.period)"> · {{ periodCn(detail.period) }}</template>
              <template v-if="detail.title"> · {{ detail.title }}</template>
              <template v-if="lifespan(detail)"> · {{ lifespan(detail) }}</template>
            </p>
            <p v-if="detail.styleNames && detail.styleNames.length" class="detail-sub">
              字/号：{{ detail.styleNames.join('、') }}
              <template v-if="detail.birthPlace">　籍贯：{{ detail.birthPlace }}</template>
            </p>
          </div>
        </header>

        <div class="detail-body">
          <section v-if="detail.life" class="detail-section full">
            <h3>人物简介</h3>
            <p class="life-text">{{ detail.life }}</p>
          </section>

          <section v-if="clickableWorks.length" class="detail-section">
            <h3>代表作</h3>
            <div class="work-tags">
              <button
                v-for="work in clickableWorks"
                :key="work"
                class="work-tag is-link"
                title="在诗词库中查看这首诗"
                @click="openWork(work)"
              >{{ work }}</button>
            </div>
          </section>

          <section v-if="detail.genres && detail.genres.length" class="detail-section">
            <h3>体裁分布</h3>
            <div class="work-tags">
              <span v-for="g in detail.genres" :key="g.name" class="genre-tag">{{ g.name }}</span>
            </div>
          </section>

          <section v-if="visibleTagGroups.length" class="detail-section full">
            <h3>题材与标签</h3>
            <div class="tag-groups">
              <div v-for="g in visibleTagGroups" :key="g.key" class="tag-group">
                <span class="tag-group-label">{{ g.key }}</span>
                <div class="work-tags">
                  <button
                    v-for="t in g.tags"
                    :key="t.name"
                    class="tag-tag is-link"
                    :title="`在诗词库中查看该${t.mode === 'cipai' ? '词牌' : '题材'}的 ${links.topics[t.name].count} 首作品`"
                    @click="openTopic(t.name, t.mode)"
                  >{{ t.name }}</button>
                </div>
              </div>
            </div>
          </section>

          <section v-if="occupationCnList(detail.occupations).length" class="detail-section">
            <h3>身份</h3>
            <p>{{ occupationCnList(detail.occupations).join('、') }}</p>
          </section>
        </div>

        <p v-if="detail.bioSource === 'classical'" class="source-note">
          传记原文出自《全唐诗》小传（OpenQTS 整理）
        </p>
        <p v-if="links && !links.available" class="source-note">
          该诗人作品暂未收录于诗词库，代表作与题材暂不可跳转（点击「查看知识图谱」可浏览其关系）
        </p>
        <p v-else-if="links && links.available" class="source-note">
          点击代表作或带 ↗ 的标签，可跳转到诗词库定位对应作品
        </p>

        <footer class="detail-footer">
          <span class="poem-count">{{ detail.poemCount }} 首作品收录于《全唐诗》</span>
          <button
            v-if="hasGraph(detail)"
            class="detail-graph-btn"
            @click="viewGraphFromDetail"
          >
            查看知识图谱 →
          </button>
        </footer>
      </section>
    </div>
  </div>
</template>

<style scoped>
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
  gap: 16px;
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

.search-box {
  position: relative;
  flex-shrink: 0;
}

.search-box input {
  width: 260px;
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
  pointer-events: none;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.poet-card {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 18px;
  background: var(--card);
  display: flex;
  flex-direction: column;
}

.card-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.avatar {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 50%;
  overflow: hidden;
  background: var(--secondary);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar img,
.detail-avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.avatar-fallback {
  font-size: 20px;
  font-weight: 500;
  color: #8a5a2b;
}

.avatar-fallback.big {
  font-size: 30px;
}

.poet-name {
  font-size: 16px;
  font-weight: 500;
}

.poet-meta {
  font-size: 12px;
  color: var(--muted-foreground);
  margin-top: 4px;
}

.poet-bio {
  font-size: 13px;
  line-height: 1.8;
  color: var(--foreground);
  /* 锁定 2 行高度（13px×1.8×2≈47px），超出部分由 line-clamp 省略。
     不使用 flex:1，避免无体裁诗人简介被拉伸成不完整的 3 行。 */
  height: 47px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-genres {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 8px;
}
.genre-chip {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(176, 122, 161, 0.12);
  color: #8c5a7d;
  font-size: 11px;
  line-height: 1.6;
}

.card-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  /* 简介改为固定 2 行后，用 auto 顶边距让底部信息栏贴底，
     保证有无体裁标签的卡片底部齐平。 */
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

.life {
  flex: 1;
  min-width: 0;
  font-size: 11px;
  color: var(--muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.detail-btn {
  border: none;
  background: transparent;
  color: #8a5a2b;
  font-size: 12px;
  cursor: pointer;
  padding: 4px 0;
  font-family: inherit;
}

.detail-btn:hover {
  text-decoration: underline;
}

.graph-btn {
  border: 1px solid rgba(138, 90, 43, 0.45);
  background: rgba(138, 90, 43, 0.06);
  color: #8a5a2b;
  font-size: 12px;
  cursor: pointer;
  padding: 3px 10px;
  border-radius: 6px;
  font-family: inherit;
  white-space: nowrap;
  transition: background 0.15s, color 0.15s;
}

.graph-btn:hover {
  background: #8a5a2b;
  color: #f7f4ee;
}

.detail-graph-btn {
  border: 1px solid rgba(138, 90, 43, 0.45);
  background: rgba(138, 90, 43, 0.06);
  color: #8a5a2b;
  font-size: 12px;
  cursor: pointer;
  padding: 5px 14px;
  border-radius: 6px;
  font-family: inherit;
  transition: background 0.15s, color 0.15s;
}

.detail-graph-btn:hover {
  background: #8a5a2b;
  color: #f7f4ee;
}

.more-wrap {
  display: flex;
  justify-content: center;
  padding: 28px 0 12px;
}

.more-btn {
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 9px 22px;
  background: var(--card);
  color: var(--foreground);
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
}

.more-btn:hover {
  background: var(--secondary);
}

.empty {
  color: var(--muted-foreground);
  font-size: 13px;
  padding: 40px 0;
  text-align: center;
}

.detail-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(30, 26, 22, 0.32);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.detail-modal {
  position: relative;
  width: min(720px, 100%);
  max-height: 86vh;
  overflow-y: auto;
  padding: 28px 30px 24px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 18px 60px rgba(45, 38, 30, 0.22);
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 18px;
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 50%;
  background: var(--secondary);
  color: var(--foreground);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.detail-header {
  display: flex;
  gap: 18px;
  align-items: flex-start;
  padding-right: 34px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--border);
}

.detail-avatar {
  width: 82px;
  height: 82px;
  flex-shrink: 0;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid var(--border);
  background: var(--secondary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.detail-head-info h2 {
  font-size: 24px;
  font-weight: 500;
  margin-bottom: 6px;
}

.detail-meta {
  font-size: 12px;
  color: #8a5a2b;
  margin-bottom: 6px;
}

.detail-sub {
  font-size: 12px;
  color: var(--muted-foreground);
  margin-bottom: 8px;
}

.detail-bio {
  font-size: 13px;
  line-height: 1.8;
  color: var(--muted-foreground);
}

.detail-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 22px;
  padding-top: 20px;
}

.detail-section.full {
  grid-column: 1 / -1;
}

.detail-section h3 {
  position: relative;
  font-size: 14px;
  font-weight: 500;
  color: #8a5a2b;
  margin-bottom: 10px;
  padding-left: 10px;
}

.detail-section h3::before {
  content: '';
  position: absolute;
  left: 0;
  top: 3px;
  width: 3px;
  height: 14px;
  border-radius: 2px;
  background: #b8895a;
}

.detail-section p {
  font-size: 13px;
  line-height: 1.9;
  color: var(--foreground);
}

.detail-section p.life-text {
  white-space: pre-line;
}

.tag-groups {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tag-group {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.tag-group-label {
  flex: 0 0 60px;
  padding-top: 6px;
  font-size: 11px;
  letter-spacing: 0.04em;
  color: var(--muted-foreground);
  white-space: nowrap;
}

.tag-group .work-tags {
  flex: 1;
  min-width: 0;
}

.work-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.work-tag {
  padding: 5px 10px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: rgba(242, 239, 232, 0.8);
  font-size: 12px;
  color: var(--foreground);
  font-family: inherit;
  cursor: default;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}

.genre-tag {
  padding: 5px 10px;
  border: 1px solid rgba(176, 122, 161, 0.35);
  border-radius: 999px;
  background: rgba(176, 122, 161, 0.1);
  font-size: 12px;
  color: #8c5a7d;
}
.tag-tag {
  padding: 5px 10px;
  border: 1px solid rgba(138, 90, 43, 0.3);
  border-radius: 999px;
  background: rgba(138, 90, 43, 0.08);
  font-size: 12px;
  color: #8a5a2b;
  font-family: inherit;
  cursor: default;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}

/* 可跳转的代表作 / 题材：实色描边 + 箭头，与纯展示标签区分 */
.work-tag.is-link,
.tag-tag.is-link {
  cursor: pointer;
  border: 1px solid #b8895a;
  background: #fffdf9;
  color: #8a5a2b;
}

.work-tag:not(.is-link),
.tag-tag:not(.is-link) {
  color: var(--muted-foreground);
  background: transparent;
  border-color: rgba(0, 0, 0, 0.1);
}

.work-tag.is-link::after,
.tag-tag.is-link::after {
  content: '↗';
  font-size: 10px;
  margin-left: 3px;
  opacity: 0.7;
}

.work-tag.is-link:hover,
.tag-tag.is-link:hover,
.work-tag.is-link:focus-visible,
.tag-tag.is-link:focus-visible {
  background: #8a5a2b;
  color: #f7f4ee;
  outline: none;
}

.source-note {
  margin-top: 18px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  font-size: 11px;
  color: var(--muted-foreground);
}

.detail-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
}

.poem-count {
  font-size: 11px;
  color: var(--muted-foreground);
}

@media (max-width: 720px) {
  .detail-body {
    grid-template-columns: 1fr;
  }

  .detail-header {
    flex-direction: column;
  }

  .toolbar {
    flex-direction: column;
  }

  .search-box input {
    width: 100%;
  }
}
</style>
