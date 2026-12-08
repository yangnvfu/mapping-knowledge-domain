<script setup>
import { ref, onMounted } from 'vue'
import { fetchPoets } from '../api/index.js'

const emit = defineEmits(['view-graph'])

const keyword = ref('')
const poets = ref([])

/**
 * 加载诗人列表
 */
async function load() {
  poets.value = await fetchPoets(keyword.value)
}

/**
 * 搜索输入时实时过滤
 */
function onSearch() {
  load()
}

/**
 * 查看某诗人在图谱中的关联
 * @param {Object} poet - 诗人数据
 */
function viewGraph(poet) {
  emit('view-graph', poet)
}

onMounted(load)
</script>

<template>
  <div class="library">
    <div class="toolbar">
      <div>
        <h2 class="page-title">诗人库</h2>
        <p class="page-sub">浏览诗人简介，搜索并查看其在图谱中的关联</p>
      </div>
      <div class="search-box">
        <input
          v-model="keyword"
          type="text"
          placeholder="搜索诗人或朝代..."
          @input="onSearch"
        />
        <span class="search-icon">⌕</span>
      </div>
    </div>

    <p v-if="poets.length === 0" class="empty">未找到匹配的诗人</p>

    <div class="card-grid">
      <article v-for="poet in poets" :key="poet.id" class="poet-card">
        <div class="card-head">
          <div class="avatar">{{ poet.name.charAt(0) }}</div>
          <div class="head-info">
            <h3 class="poet-name">{{ poet.name }}</h3>
            <p class="poet-meta">{{ poet.dynasty }} · {{ poet.title }}</p>
          </div>
        </div>
        <p class="poet-bio">{{ poet.bio }}</p>
        <div class="card-foot">
          <span class="life">{{ poet.birth }} · {{ poet.relationCount }} 条关系</span>
          <button class="graph-btn" @click="viewGraph(poet)">查看图谱 →</button>
        </div>
      </article>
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
}

.card-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.avatar {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 500;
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
  min-height: 70px;
}

.card-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

.life {
  font-size: 11px;
  color: var(--muted-foreground);
}

.graph-btn {
  border: none;
  background: transparent;
  color: var(--foreground);
  font-size: 12px;
  cursor: pointer;
  padding: 4px 0;
}

.graph-btn:hover {
  text-decoration: underline;
}

.empty {
  color: var(--muted-foreground);
  font-size: 13px;
  padding: 40px 0;
  text-align: center;
}
</style>
