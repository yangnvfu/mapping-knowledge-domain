<script setup>
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import * as echarts from 'echarts'
import { fetchGraph } from '../api/index.js'

const props = defineProps({
  viewType: { type: String, default: 'all' },
  focusId: { type: String, default: null }
})

const emit = defineEmits(['node-click'])

const chartEl = ref(null)
let chart = null

/**
 * 把图数据映射成 ECharts graph 系列配置
 * @param {{nodes: Array, links: Array, categories: Array}} data
 */
function buildOption(data) {
  const titles = {
    all: ['古诗词知识图谱', '点击节点查看相关诗词'],
    poet: ['诗人知识图谱', '好友 · 父子 · 兄弟 · 流派 · 祖籍'],
    poem: ['诗词知识图谱', '诗人 — 朝代 — 诗词 — 意象 — 题材（开题报告本体）']
  }
  let [title, subtitle] = titles[props.viewType] || titles.all

  // 聚焦某诗人时，标题显示该诗人姓名
  if (props.viewType === 'poet' && props.focusId) {
    const focusNode = data.nodes.find(n => n.id === props.focusId)
    if (focusNode) {
      title = `${focusNode.name} · 关系图谱`
      subtitle = `仅显示与 ${focusNode.name} 直接相关的节点`
    }
  }

  return {
    title: {
      text: title,
      subtext: subtitle,
      left: 20,
      top: props.focusId ? 56 : 16,
      textStyle: { fontSize: 18, fontWeight: 500 }
    },
    legend: [
      {
        data: data.categories.map(c => c.name),
        top: 20,
        right: 20,
        orient: 'vertical'
      }
    ],
    tooltip: {
      trigger: 'item',
      formatter: params => {
        if (params.dataType === 'edge') {
          return `${params.data.sourceName} —${params.data.value}→ ${params.data.targetName}`
        }
        return `${params.data.name}<br/>类型：${params.data.categoryName}`
      }
    },
    series: [
      {
        type: 'graph',
        layout: 'force',
        roam: true,
        draggable: true,
        data: data.nodes.map(n => ({
          ...n,
          name: n.name,
          symbolSize: n.label === 'Poem' ? 34 : 26,
          categoryName: data.categories.find(c => c.key === n.label)?.name,
          itemStyle: { color: data.categories.find(c => c.key === n.label)?.color }
        })),
        links: data.links.map(l => ({
          ...l,
          sourceName: data.nodes.find(n => n.id === l.source)?.name,
          targetName: data.nodes.find(n => n.id === l.target)?.name,
          label: { show: true, formatter: l.value, fontSize: 10 }
        })),
        categories: data.categories.map(c => ({
          name: c.name,
          itemStyle: { color: c.color }
        })),
        force: { repulsion: 320, edgeLength: [90, 160], gravity: 0.08 },
        label: { show: true, position: 'right', fontSize: 12 },
        emphasis: { focus: 'adjacency', lineStyle: { width: 3 } },
        lineStyle: { color: 'source', curveness: 0.1, opacity: 0.6 }
      }
    ]
  }
}

/**
 * 加载数据并渲染图表
 */
async function render() {
  const data = await fetchGraph(props.viewType, props.focusId)
  if (!chart) return
  chart.setOption(buildOption(data), true)
}

function handleResize() {
  chart?.resize()
}

watch(() => [props.viewType, props.focusId], async () => {
  await nextTick()
  render()
})

onMounted(async () => {
  chart = echarts.init(chartEl.value)
  await render()

  chart.on('click', params => {
    if (params.dataType === 'node') {
      emit('node-click', params.data)
    }
  })

  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  chart?.dispose()
})
</script>

<template>
  <div ref="chartEl" class="graph-chart"></div>
</template>

<style scoped>
.graph-chart {
  width: 100%;
  height: 100%;
  min-height: 480px;
}
</style>
