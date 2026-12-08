<script setup>
import { ref } from 'vue'

const props = defineProps({
  current: { type: String, required: true }
})

const emit = defineEmits(['change'])

const groups = [
  {
    key: 'poet',
    label: '诗人库',
    icon: 'P',
    children: [
      { key: 'poet-cards', label: '诗人卡片' },
      { key: 'poet-graph', label: '诗人知识图谱' }
    ]
  },
  {
    key: 'poem',
    label: '诗词库',
    icon: 'S',
    children: [
      { key: 'poem-appreciation', label: '诗词鉴赏' },
      { key: 'poem-graph', label: '诗词知识图谱' }
    ]
  },
  {
    key: 'qa',
    label: '诗词问答',
    icon: 'Q',
    children: []
  }
]

const expanded = ref({ poet: true, poem: true })

function toggleGroup(key) {
  expanded.value[key] = !expanded.value[key]
}

function select(key) {
  emit('change', key)
}
</script>

<template>
  <aside class="sidebar">
    <div class="brand">
      <span class="brand-mark">诗</span>
      <div>
        <p class="brand-title">古诗词知识图谱</p>
        <p class="brand-sub">智能查询系统</p>
      </div>
    </div>

    <nav class="nav">
      <div v-for="group in groups" :key="group.key" class="nav-group">
        <button
          class="group-btn"
          :class="{ active: props.current.startsWith(group.key) }"
          @click="group.children.length ? toggleGroup(group.key) : select('qa')"
        >
          <span class="group-icon">{{ group.icon }}</span>
          <span class="group-label">{{ group.label }}</span>
          <span v-if="group.children.length" class="arrow">{{ expanded[group.key] ? '−' : '+' }}</span>
        </button>

        <div v-if="group.children.length && expanded[group.key]" class="children">
          <button
            v-for="child in group.children"
            :key="child.key"
            class="child-btn"
            :class="{ active: props.current === child.key }"
            @click="select(child.key)"
          >
            <span class="dot"></span>
            {{ child.label }}
          </button>
        </div>
      </div>
    </nav>

    <div class="footer">
      <p>知识图谱课程大作业</p>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 220px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--border);
  background: var(--card);
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 18px 16px;
  border-bottom: 1px solid var(--border);
}

.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: var(--foreground);
  color: var(--background);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  font-weight: 500;
}

.brand-title {
  font-size: 14px;
  font-weight: 500;
}

.brand-sub {
  font-size: 11px;
  color: var(--muted-foreground);
  margin-top: 2px;
}

.nav {
  flex: 1;
  padding: 12px 8px;
  overflow-y: auto;
}

.nav-group {
  margin-bottom: 6px;
}

.group-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border: none;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
  font-size: 14px;
  color: var(--foreground);
  text-align: left;
}

.group-btn:hover {
  background: var(--secondary);
}

.group-btn.active {
  background: var(--secondary);
  font-weight: 500;
}

.group-icon {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  background: var(--secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: var(--muted-foreground);
}

.group-label {
  flex: 1;
}

.arrow {
  font-size: 14px;
  color: var(--muted-foreground);
}

.children {
  padding: 4px 0 6px 22px;
}

.child-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: none;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
  font-size: 13px;
  color: var(--muted-foreground);
  text-align: left;
}

.child-btn:hover {
  background: var(--secondary);
}

.child-btn.active {
  background: var(--foreground);
  color: var(--background);
}

.dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.6;
}

.footer {
  padding: 14px 16px;
  border-top: 1px solid var(--border);
  font-size: 11px;
  color: var(--muted-foreground);
}
</style>
