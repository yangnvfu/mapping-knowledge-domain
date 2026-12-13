<script setup>
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import * as echarts from 'echarts'
import { fetchGraph } from '../api/index.js'
import AVATAR_CROP from '../data/avatar-crop.js'

const props = defineProps({
  viewType: { type: String, default: 'all' },
  focusId: { type: String, default: null },
  poemId: { type: String, default: null }
})

const emit = defineEmits(['node-click', 'clear-selection'])

const chartEl = ref(null)
const graphAuthor = ref('李白')
const graphImagery = ref('月')
const graphStatus = ref('')
const focusedPoemId = ref(null)
let chart = null
let renderToken = 0

// 头像裁圆缓存：url -> Promise<dataURL>，避免重复解码与绘制
const circleCache = new Map()

/**
 * 把一张头像裁成圆形（含白色描边），返回 PNG dataURL
 * 默认居中等比裁剪；配置了 crop 时用"顶部对齐 + 放大"把全身像的头部找回来
 * @param {string} url - 头像地址
 * @param {{zoom: number, focusY: number}|null} crop - 裁剪参数，null 表示默认居中
 * @returns {Promise<string|null>} 圆形头像 dataURL，失败返回 null
 */
function toCircleDataUrl(url, crop = null) {
  const cacheKey = crop ? `${url}|${crop.zoom}|${crop.focusY}|${crop.focusX || 0.5}` : url
  if (circleCache.has(cacheKey)) return circleCache.get(cacheKey)

  const task = new Promise(resolve => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      try {
        const size = 128
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        const radius = size / 2 - 1

        // 默认：等比铺满 + 居中（适合头/半身特写）
        // 配置 crop：按 zoom 放大、focusY 上移取景（适合全身立像，把头找回来）
        let sx, sy, sw, sh
        if (crop) {
          // 与裁剪实验一致：按 zoom 缩小取景框、focusY/focusX 调整取景位置，再换算成源图坐标
          const zoom = crop.zoom || 1
          const focusY = crop.focusY == null ? 0.5 : crop.focusY
          const focusX = crop.focusX == null ? 0.5 : crop.focusX
          const sc = Math.max(size / img.width, size / img.height)
          const view = size / zoom
          sw = sh = view / sc
          sx = ((size - view) * focusX) / sc             // 水平焦点：0 左、0.5 居中
          sy = ((size - view) * focusY) / sc             // 垂直焦点：0 顶部、0.5 居中
        } else {
          const scale = Math.max(size / img.width, size / img.height)
          sw = size / scale
          sh = size / scale
          sx = (img.width - sw) / 2
          sy = (img.height - sh) / 2
        }

        ctx.save()
        ctx.beginPath()
        ctx.arc(size / 2, size / 2, radius, 0, Math.PI * 2)
        ctx.closePath()
        ctx.clip()
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size)
        ctx.restore()

        // 外圈白色描边 + 内圈淡褐细线，让圆形边界在浅色背景上清晰
        ctx.beginPath()
        ctx.arc(size / 2, size / 2, radius - 3, 0, Math.PI * 2)
        ctx.lineWidth = 6
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)'
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(size / 2, size / 2, radius - 7, 0, Math.PI * 2)
        ctx.lineWidth = 2
        ctx.strokeStyle = 'rgba(150, 120, 80, 0.4)'
        ctx.stroke()

        resolve(canvas.toDataURL('image/png'))
      } catch (e) {
        resolve(null)
      }
    }
    img.onerror = () => resolve(null)
    img.src = url
  })

  circleCache.set(cacheKey, task)
  return task
}

/**
 * 为所有带头像的诗人节点预生成圆形头像
 * @param {{nodes: Array}} data - 图数据，命中节点会被写入 circleAvatar 字段
 */
async function prepareCircleAvatars(data) {
  const targets = data.nodes.filter(n => n.label === 'Poet' && n.avatar)
  if (!targets.length) return

  const urls = await Promise.all(
    targets.map(n => toCircleDataUrl(n.avatar, AVATAR_CROP[n.id] || null))
  )
  targets.forEach((n, i) => {
    if (urls[i]) {
      n.circleAvatar = urls[i]
    } else {
      // 头像文件被删/损坏时加载失败，清空 avatar 让节点回退为「文字圆点」，避免出现破图
      n.avatar = ''
    }
  })
}

/**
 * 把图数据映射成 ECharts graph 系列配置
 * @param {{nodes: Array, links: Array, categories: Array}} data
 */
function buildOption(data) {
  const titles = {
    all: ['古诗词知识图谱', '点击节点查看相关诗词'],
    poet: ['诗人知识图谱', '点击诗人查看其关系与属性'],
    poem: ['诗词知识图谱', '点击节点查看相关诗词']
  }
  let [title, subtitle] = titles[props.viewType] || titles.all
  let focused = false

  // 聚焦某诗人时，标题显示该诗人姓名
  if (props.viewType === 'poet' && props.focusId && data.focused) {
    const focusNode = data.nodes.find(n => n.id === props.focusId)
    if (focusNode) {
      title = `${focusNode.name} · 关系图谱`
      subtitle = `仅显示与 ${focusNode.name} 直接相关的节点`
      focused = true
    }
  } else if (props.viewType === 'poet' && props.focusId && !data.focused) {
    // 该诗人尚未收录关系数据，退回显示完整图谱
    subtitle = '该诗人暂未收录关系数据，已展示完整诗人图谱'
  }

  return {
    title: {
      text: title,
      subtext: subtitle,
      left: 20,
      top: focused ? 56 : 16,
      textStyle: { fontSize: 18, fontWeight: 500 }
    },
    legend: [
      {
        data: data.categories.map(c => c.name),
        top: 16,
        right: 16,
        orient: 'vertical',
        itemGap: 6,
        itemWidth: 10,
        itemHeight: 10,
        textStyle: { fontSize: 11, color: '#4a3a2a' },
        // 类别变多后图例变长，加一层浅底避免被图谱节点压住看不清
        backgroundColor: 'rgba(247, 244, 238, 0.92)',
        borderColor: 'rgba(138, 90, 43, 0.18)',
        borderWidth: 1,
        borderRadius: 6,
        padding: [8, 10]
      }
    ],
    tooltip: {
      trigger: 'item',
      formatter: params => {
        if (params.dataType === 'edge') {
          return echarts.format.encodeHTML(
            `${params.data.sourceName} —${params.data.value}→ ${params.data.targetName}`
          )
        }
        return `${echarts.format.encodeHTML(params.data.name)}<br/>类型：${params.data.categoryName}`
      }
    },
    series: [
      {
        type: 'graph',
        layout: 'force',
        roam: true,
        draggable: true,
        data: data.nodes.map(n => {
          const cat = data.categories.find(c => c.key === n.label)
          // 诗人节点若有本地头像，用裁好的圆形头像替代圆点
          const hasAvatar = n.label === 'Poet' && !!n.avatar
          const node = {
            ...n,
            nodeType: n.label,
            name: n.name,
            symbol: hasAvatar
              ? 'image://' + (n.circleAvatar || n.avatar)
              : 'circle',
            // tag 为诗人图谱的标签节点（题材/地名/时令…），统一小一号避免喧宾夺主；
            // 诗词图谱无此字段，节点尺寸维持原样
            symbolSize: hasAvatar
              ? 50
              : (n.tag ? 20
                : (n.label === 'Work' ? 22
                  : (n.label === 'Poem' ? 34 : (n.label === 'Genre' ? 24 : 26)))),
            categoryName: cat?.name,
            label: {},
            itemStyle: { color: cat?.color }
          }
          if (hasAvatar) {
            node.label = {
              show: true,
              position: 'bottom',
              distance: 5,
              fontSize: 12,
              color: '#4a3a2a',
              backgroundColor: 'rgba(247,244,238,0.82)',
              padding: [2, 5],
              borderRadius: 4
            }
          }
          return node
        }),
        links: data.links.map(l => ({
          ...l,
          sourceName: data.nodes.find(n => n.id === l.source)?.name,
          targetName: data.nodes.find(n => n.id === l.target)?.name,
          // 局部图直接展示关系文字，总图在悬停时展示
          label: {
            show: focused,
            formatter: l.value,
            fontSize: 10,
            color: '#4a3a2a',
            backgroundColor: 'rgba(247,244,238,0.9)',
            padding: [1, 3],
            borderRadius: 3
          },
          emphasis: {
            label: {
              show: true,
              formatter: l.value,
              fontSize: 10,
              color: '#4a3a2a',
              backgroundColor: 'rgba(247,244,238,0.9)',
              padding: [1, 3],
              borderRadius: 3
            }
          }
        })),
        categories: data.categories.map(c => ({
          name: c.name,
          itemStyle: { color: c.color }
        })),
        force: {
          repulsion: 900,
          edgeLength: [180, 320],
          gravity: 0.04,
          friction: 0.6,
          edgeStrength: 0.6
        },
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
  const token = ++renderToken
  graphStatus.value = '加载中…'
  chart?.clear()
  try {
    const data = await fetchGraph(props.viewType, props.focusId, {
      author: focusedPoemId.value ? undefined : graphAuthor.value.trim(),
      imagery: focusedPoemId.value ? undefined : graphImagery.value.trim(),
      poemId: focusedPoemId.value
    })
    if (!chart || token !== renderToken) return

    await prepareCircleAvatars(data)
    if (!chart || token !== renderToken) return

    chart.setOption(buildOption(data), true)
    graphStatus.value = data.nodes.length ? '' : '未找到匹配的图谱节点'
  } catch (error) {
    if (token === renderToken) graphStatus.value = error.message
  }
}

function searchGraph() {
  focusedPoemId.value = null
  emit('clear-selection')
  render()
}

function handleResize() {
  chart?.resize()
}

watch(() => [props.viewType, props.focusId, props.poemId], async () => {
  focusedPoemId.value = props.poemId
  await nextTick()
  render()
})

onMounted(() => {
  focusedPoemId.value = props.poemId
  chart = echarts.init(chartEl.value)
  chart.on('click', params => {
    if (params.dataType === 'node') {
      emit('node-click', { ...params.data, label: params.data.nodeType })
    }
  })

  window.addEventListener('resize', handleResize)
  render()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  renderToken++
  chart?.dispose()
  chart = null
})
</script>

<template>
  <div class="graph-view">
    <form v-if="props.viewType === 'poem'" class="graph-filters" @submit.prevent="searchGraph">
      <label>诗人 <input v-model="graphAuthor" placeholder="不限" maxlength="100" /></label>
      <label>意象 <input v-model="graphImagery" placeholder="不限" maxlength="100" /></label>
      <button type="submit">查询</button>
    </form>
    <p v-if="graphStatus" class="graph-status" role="status">{{ graphStatus }}</p>
    <div ref="chartEl" class="graph-chart"></div>
  </div>
</template>

<style scoped>
.graph-view {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
}

.graph-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 12px 20px;
  font-size: 13px;
  border-bottom: 1px solid var(--border);
}

.graph-filters input, .graph-filters button {
  padding: 4px 8px;
  font: inherit;
  color: inherit;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 5px;
}

.graph-filters input { width: 100px; }
.graph-filters button { cursor: pointer; }
.graph-status { padding: 12px 20px; font-size: 13px; }

.graph-chart {
  flex: 1;
  width: 100%;
  min-height: 0;
}
</style>
