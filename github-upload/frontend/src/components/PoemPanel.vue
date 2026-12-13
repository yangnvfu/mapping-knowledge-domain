<script setup>
import { computed } from 'vue'

const props = defineProps({
  node: { type: Object, default: null },
  poems: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
  mode: { type: String, default: 'poem' },
  poetBio: { type: String, default: null },
  poetLife: { type: String, default: null },
  relations: { type: Array, default: () => [] }
})

/**
 * 诗人图谱节点分流：诗人 / 代表作 / 体裁·祖籍·流派（仅邻居）/ 题材·标签（诗+邻居）
 * @returns {string} poet | work | struct | topic
 */
const kind = computed(() => {
  const label = props.node?.label
  if (label === 'Poet') return 'poet'
  if (label === 'Work') return 'work'
  if (['Genre', 'Origin', 'School'].includes(label)) return 'struct'
  return 'topic'
})

const inPoetGraph = computed(() => props.mode === 'poet')
// 人物简介仅诗人展示
const showBio = computed(() => inPoetGraph.value && kind.value === 'poet')
// 一跳邻居：除代表作外均展示（代表作只展示诗原文）
const showNeighbors = computed(() => inPoetGraph.value && kind.value !== 'work')
// 诗原文：体裁/祖籍/流派不取不展示；诗词图谱节点始终展示
const showPoems = computed(() => !inPoetGraph.value || kind.value !== 'struct')

const relationsTitle = computed(() => kind.value === 'poet' ? '关联关系' : '关联节点')
const poemsTitle = computed(() => {
  if (!inPoetGraph.value) return ''
  if (kind.value === 'poet') return '图谱收录作品'
  if (kind.value === 'work') return '作品原文'
  return `与「${props.node?.name}」相关的诗词`
})
</script>

<template>
  <aside class="panel">
    <div v-if="!node" class="empty">
      <p class="empty-title">详情面板</p>
      <p class="empty-hint">点击左侧图谱中的任意节点<br/>查看详情</p>
    </div>

    <div v-else class="content">
      <div class="node-head">
        <span class="node-name">{{ node.name }}</span>
        <span class="node-type">{{ node.categoryName }}</span>
      </div>

      <!-- 诗人图谱：人物简介（仅诗人） -->
      <template v-if="showBio">
        <p v-if="poetBio" class="bio">{{ poetBio }}</p>
        <template v-if="poetLife">
          <div class="section-label">人物简介</div>
          <p class="poet-life">{{ poetLife }}</p>
        </template>
      </template>

      <!-- 一跳邻居：诗人/题材/体裁/祖籍/流派，代表作除外 -->
      <template v-if="showNeighbors">
        <div class="section-label">{{ relationsTitle }}</div>
        <p v-if="relations.length === 0 && !loading" class="hint">暂无关联</p>
        <ul v-else class="relation-list">
          <li v-for="(r, i) in relations" :key="i" class="relation-item">
            <span class="rel-type">{{ r.type }}</span>
            <span class="rel-target">{{ r.target }}</span>
            <span v-if="r.label && r.label !== 'Poet'" class="rel-kind">{{ r.label }}</span>
          </li>
        </ul>
      </template>

      <!-- 诗原文：诗人/代表作/题材标签，体裁祖籍流派除外 -->
      <template v-if="showPoems">
        <div v-if="poemsTitle" class="section-label works-label">{{ poemsTitle }}</div>
        <p v-if="loading" class="hint">加载中...</p>
        <p v-else-if="error" class="hint" role="alert">{{ error }}</p>
        <template v-else>
          <p v-if="poems.length === 0" class="hint">暂无关联诗词</p>

          <article v-for="poem in poems" :key="poem.id" class="poem-card">
            <h3 class="poem-title">{{ poem.title }}</h3>
            <p class="poem-meta">{{ poem.dynasty }} · {{ poem.author }}</p>
            <p class="poem-content">{{ poem.content }}</p>
            <p v-if="poem.imagery?.length" class="poem-meta">意象 · {{ poem.imagery.join('、') }}</p>
            <p v-if="poem.themes?.length" class="poem-meta">
              题材 · {{ poem.themes.map(tag => `${tag.name}（${tag.reviewStatus}）`).join('、') }}
            </p>
          </article>
        </template>
      </template>
    </div>
  </aside>
</template>

<style scoped>
.panel {
  width: 320px;
  flex-shrink: 0;
  border-left: 1px solid var(--border);
  padding: 20px;
  overflow-y: auto;
  background: var(--card);
}

.empty {
  padding-top: 60px;
  text-align: center;
}

.empty-title {
  font-size: 15px;
  font-weight: 500;
  margin-bottom: 12px;
}

.empty-hint,
.hint {
  font-size: 13px;
  color: var(--muted-foreground);
  line-height: 1.8;
}

.node-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 16px;
}

.node-name {
  font-size: 18px;
  font-weight: 500;
}

.node-type {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
  background: var(--secondary);
  color: var(--muted-foreground);
}

.bio {
  font-size: 13px;
  line-height: 1.9;
  margin-bottom: 20px;
}

.poet-life {
  font-size: 13px;
  line-height: 1.95;
  margin-bottom: 20px;
  color: var(--foreground);
  text-align: justify;
}

.section-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--muted-foreground);
  margin-bottom: 10px;
}

.works-label {
  margin-top: 16px;
}

.relation-list {
  list-style: none;
}

.relation-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 0;
  border-bottom: 1px solid var(--border);
  font-size: 13px;
}

.rel-type {
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 5px;
  background: var(--secondary);
  color: var(--muted-foreground);
  min-width: 48px;
  text-align: center;
}

.rel-target {
  font-weight: 500;
  flex: 1;
}

.rel-kind {
  font-size: 11px;
  color: var(--muted-foreground);
  opacity: 0.75;
}

.poem-card {
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
}

.poem-title {
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 6px;
}

.poem-meta {
  font-size: 12px;
  color: var(--muted-foreground);
  margin-bottom: 10px;
}

.poem-content {
  white-space: pre-line;
  font-size: 13px;
  line-height: 1.9;
}
</style>
