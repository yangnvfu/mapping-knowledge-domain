<script setup>
import { ref, onMounted } from 'vue'
import { fetchPoems } from '../api/index.js'

const keyword = ref('')
const poems = ref([])
const expandedId = ref(null)

/**
 * 加载诗词列表
 */
async function load() {
  poems.value = await fetchPoems(keyword.value)
}

function onSearch() {
  load()
}

/**
 * 展开/收起赏析
 * @param {string} id - 诗词 id
 */
function toggle(id) {
  expandedId.value = expandedId.value === id ? null : id
}

onMounted(load)
</script>

<template>
  <div class="library">
    <div class="toolbar">
      <div>
        <h2 class="page-title">诗词库</h2>
        <p class="page-sub">鉴赏经典诗词，搜索标题或作者</p>
      </div>
      <div class="search-box">
        <input
          v-model="keyword"
          type="text"
          placeholder="搜索诗词或作者..."
          @input="onSearch"
        />
        <span class="search-icon">⌕</span>
      </div>
    </div>

    <p v-if="poems.length === 0" class="empty">未找到匹配的诗词</p>

    <div class="poem-list">
      <article v-for="poem in poems" :key="poem.id" class="poem-card">
        <div class="poem-head">
          <div>
            <h3 class="poem-title">{{ poem.title }}</h3>
            <p class="poem-meta">{{ poem.dynasty }} · {{ poem.author }}</p>
          </div>
          <button class="toggle-btn" @click="toggle(poem.id)">
            {{ expandedId === poem.id ? '收起' : '赏析' }}
          </button>
        </div>

        <p class="poem-content">{{ poem.content }}</p>

        <div v-if="expandedId === poem.id" class="appreciation">
          <p class="appreciation-label">赏析</p>
          <p class="appreciation-text">{{ poem.appreciation }}</p>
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

.poem-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 760px;
}

.poem-card {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 18px 20px;
  background: var(--card);
}

.poem-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.poem-title {
  font-size: 17px;
  font-weight: 500;
}

.poem-meta {
  font-size: 12px;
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
}

.toggle-btn:hover {
  background: var(--secondary);
}

.poem-content {
  font-size: 14px;
  line-height: 2;
  color: var(--foreground);
}

.appreciation {
  margin-top: 14px;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--secondary);
}

.appreciation-label {
  font-size: 12px;
  font-weight: 500;
  margin-bottom: 6px;
}

.appreciation-text {
  font-size: 13px;
  line-height: 1.8;
  color: var(--muted-foreground);
}

.empty {
  color: var(--muted-foreground);
  font-size: 13px;
  padding: 40px 0;
  text-align: center;
}
</style>
