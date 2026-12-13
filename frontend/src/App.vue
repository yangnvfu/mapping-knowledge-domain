<script setup>
import { ref, computed } from 'vue'
import Sidebar from './components/Sidebar.vue'
import KnowledgeGraph from './components/KnowledgeGraph.vue'
import PoemPanel from './components/PoemPanel.vue'
import PoetLibrary from './components/PoetLibrary.vue'
import PoemLibrary from './components/PoemLibrary.vue'
import QAView from './components/QAView.vue'
import { fetchPoemsByNode, fetchPoemsByGraphNode, fetchPoetDetail, hasPoetRelations } from './api/index.js'

const currentView = ref('poet-cards')

const selectedNode = ref(null)
const poems = ref([])
const loading = ref(false)
const poetBio = ref(null)
const poetLife = ref(null)
const relations = ref([])
const focusPoetId = ref(null)

// 图谱类视图才显示右侧详情面板
const graphViews = ['poet-graph', 'poem-graph']
const graphType = computed(() => {
  if (currentView.value === 'poet-graph') return 'poet'
  if (currentView.value === 'poem-graph') return 'poem'
  return 'all'
})
const showPanel = computed(() => graphViews.includes(currentView.value))

// 问答中点击关联作品时，跳转到诗词库
const qaPoem = ref(null)

// 诗人库点击代表作/题材时，带到诗词库的筛选条件（key 保证重复点击也生效）
const poemQuery = ref(null)
let poemQuerySeq = 0

/**
 * 处理功能栏切换
 * @param {string} key - 视图标识
 */
function changeView(key) {
  currentView.value = key
  selectedNode.value = null
  poems.value = []
  poetBio.value = null
  poetLife.value = null
  relations.value = []
  focusPoetId.value = null
  if (key === 'poem-appreciation') poemQuery.value = null
}

/**
 * 诗人库点击代表作/题材，跳转诗词库并筛选定位
 * @param {Object} query - {mode:'title'|'tag', author, title?, topic?, label?}
 */
function openPoemByQuery(query) {
  poemQuery.value = { ...query, key: ++poemQuerySeq }
  currentView.value = 'poem-appreciation'
}

/**
 * 诗词库清除筛选条件（回到全库浏览）
 */
function clearPoemQuery() {
  poemQuery.value = null
}

/**
 * 处理图谱节点点击事件
 * @param {Object} node - 被点击的节点
 */
async function handleNodeClick(node) {
  selectedNode.value = node
  loading.value = true
  if (currentView.value === 'poet-graph') {
    const detail = await fetchPoetDetail(node)
    poetBio.value = detail.bio
    poetLife.value = detail.life
    relations.value = detail.relations
    poems.value = await fetchPoemsByGraphNode(node)
  } else {
    poems.value = await fetchPoemsByNode(node)
  }
  loading.value = false
}

/**
 * 从诗人卡片跳转到诗人图谱，并聚焦该诗人
 * 始终传入诗人 id：已收录关系则聚焦一跳邻居，未收录则由图谱提示并展示完整图谱
 * @param {Object} poet - 诗人数据
 */
function goPoetGraph(poet) {
  currentView.value = 'poet-graph'
  focusPoetId.value = poet?.id || null
  selectedNode.value = null
  poetBio.value = null
  poetLife.value = null
  relations.value = []
}

/** 当前是否处于有效聚焦（诗人已收录关系数据） */
const focusActive = computed(
  () => !!focusPoetId.value && hasPoetRelations(focusPoetId.value)
)

/**
 * 取消聚焦，显示完整诗人图谱
 */
function clearFocus() {
  focusPoetId.value = null
  selectedNode.value = null
  poetBio.value = null
  poetLife.value = null
  relations.value = []
}

/**
 * 问答中查看关联作品，跳转到诗词库
 * @param {Object} poem - 诗词数据
 */
function showQAPoem(poem) {
  qaPoem.value = poem
  currentView.value = 'poem-appreciation'
}
</script>

<template>
  <div class="app">
    <Sidebar :current="currentView" @change="changeView" />

    <div class="content">
      <PoetLibrary
        v-if="currentView === 'poet-cards'"
        @view-graph="goPoetGraph"
        @open-poem="openPoemByQuery"
      />

      <PoemLibrary
        v-else-if="currentView === 'poem-appreciation'"
        :query="poemQuery"
        @clear-query="clearPoemQuery"
      />

      <QAView
        v-else-if="currentView === 'qa'"
        @show-poem="showQAPoem"
      />

      <div v-else class="graph-layout">
        <div class="graph-wrap">
          <button
            v-if="currentView === 'poet-graph' && focusActive"
            class="back-btn"
            @click="clearFocus"
          >
            ← 返回完整诗人图谱
          </button>
          <KnowledgeGraph
            :view-type="graphType"
            :focus-id="focusPoetId"
            @node-click="handleNodeClick"
          />
        </div>
        <PoemPanel
          v-if="showPanel"
          :node="selectedNode"
          :poems="poems"
          :loading="loading"
          :mode="currentView === 'poet-graph' ? 'poet' : 'poem'"
          :poet-bio="poetBio"
          :poet-life="poetLife"
          :relations="relations"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  height: 100vh;
}

.content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.graph-layout {
  display: flex;
  flex: 1;
  min-height: 0;
}

.graph-wrap {
  flex: 1;
  min-width: 0;
  position: relative;
}

.back-btn {
  position: absolute;
  top: 18px;
  left: 20px;
  z-index: 10;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--card);
  color: var(--foreground);
  font-size: 12px;
  padding: 6px 12px;
  cursor: pointer;
  font-family: inherit;
}

.back-btn:hover {
  background: var(--secondary);
}
</style>
