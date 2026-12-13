<script setup>
import { ref, computed, watch } from 'vue'
import { composePoem } from '../api/index.js'
import brushIcon from '../assets/icons/brush.png'

const form = ref({
  form: '诗',
  genre: '七言绝句',
  theme: '',
  imageryInput: '',
  style: ''
})

const results = ref([])
const loading = ref(false)
const error = ref('')

const shiGenres = ['七言绝句', '五言绝句', '七言律诗', '五言律诗', '古风']
const ciGenres = ['如梦令', '浣溪沙', '蝶恋花', '清平乐', '水调歌头']
const genreOptions = computed(() => (form.value.form === '诗' ? shiGenres : ciGenres))

// 切换「诗 / 词」时，把体裁重置为对应组的第一项
watch(
  () => form.value.form,
  () => {
    form.value.genre = genreOptions.value[0]
  }
)

/**
 * 解析逗号分隔的意象输入
 * @param {string} text
 * @returns {string[]}
 */
function parseImagery(text) {
  return (text || '')
    .split(/[,，、;；\s]+/)
    .map(item => item.trim())
    .filter(Boolean)
    .slice(0, 8)
}

async function generate() {
  if (loading.value) return
  if (!form.value.genre) {
    error.value = '请选择体式。'
    return
  }
  loading.value = true
  error.value = ''
  try {
    const poem = await composePoem({
      form: form.value.form,
      genre: form.value.genre,
      theme: form.value.theme,
      imagery: parseImagery(form.value.imageryInput),
      style: form.value.style
    })
    results.value.unshift({
      ...poem,
      key: Date.now(),
      brief: [form.value.genre, form.value.theme && `主题：${form.value.theme}`, form.value.style && `风格：${form.value.style}`]
        .filter(Boolean)
        .join(' · ')
    })
  } catch (cause) {
    error.value = cause.message || '创作失败，请重试。'
  } finally {
    loading.value = false
  }
}

/**
 * 复制一首诗为文本
 * @param {Object} poem
 */
async function copyPoem(poem) {
  const lines = [`《${poem.title}》`, poem.content]
  if (poem.translation) lines.push(`\n【白话译文】${poem.translation}`)
  if (poem.meaning) lines.push(`\n【诗意解读】${poem.meaning}`)
  if (poem.appreciation) lines.push(`\n【赏析】${poem.appreciation}`)
  const text = lines.join('\n')
  try {
    await navigator.clipboard.writeText(text)
    poem.copied = true
    setTimeout(() => { poem.copied = false }, 1500)
  } catch {
    error.value = '复制失败，请手动选择文本。'
  }
}
</script>

<template>
  <div class="compose">
    <div class="compose-head">
      <h2 class="page-title">诗词创作</h2>
      <p class="page-sub">由大模型按体式、主题与意象原创诗作，格律力求协调，仅供参考</p>
    </div>

    <div class="compose-body">
      <section class="form-card">
        <div class="field">
          <label class="field-label">体式</label>
          <div class="seg">
            <button
              v-for="opt in ['诗', '词']"
              :key="opt"
              class="seg-btn"
              :class="{ active: form.form === opt }"
              @click="form.form = opt"
            >
              {{ opt }}
            </button>
          </div>
        </div>

        <div class="field">
          <label class="field-label">{{ form.form }}的体裁</label>
          <div class="chips">
            <button
              v-for="g in genreOptions"
              :key="g"
              class="chip"
              :class="{ active: form.genre === g }"
              @click="form.genre = g"
            >
              {{ g }}
            </button>
          </div>
        </div>

        <div class="field">
          <label class="field-label">主题</label>
          <input
            v-model="form.theme"
            type="text"
            maxlength="100"
            placeholder="例如：秋日思乡 / 边塞送别 / 江南春景"
          />
        </div>

        <div class="field">
          <label class="field-label">意象（可选，顿号或逗号分隔）</label>
          <input
            v-model="form.imageryInput"
            type="text"
            maxlength="120"
            placeholder="例如：明月、落叶、孤舟"
          />
        </div>

        <div class="field">
          <label class="field-label">风格（可选）</label>
          <input
            v-model="form.style"
            type="text"
            maxlength="40"
            placeholder="例如：清冷含蓄 / 豪放雄浑 / 清新自然"
          />
        </div>

        <button class="generate-btn" :disabled="loading" @click="generate">
          {{ loading ? '正在创作…' : '开始创作' }}
        </button>

        <p v-if="error" class="error" role="alert">{{ error }}</p>
      </section>

      <section class="results">
        <div v-if="results.length === 0 && !loading" class="placeholder">
          <img class="placeholder-icon" :src="brushIcon" alt="诗词创作" />
          <p class="placeholder-title">还没有作品</p>
          <p class="placeholder-hint">填写左侧体式与主题，点击「开始创作」生成一首原创诗词</p>
        </div>

        <article v-for="poem in results" :key="poem.key" class="poem-card">
          <header class="poem-head">
            <div>
              <h3 class="poem-title">{{ poem.title }}</h3>
              <p class="poem-sub">{{ poem.brief }}</p>
            </div>
            <span class="badge">{{ poem.genre }}</span>
          </header>
          <p class="poem-content">{{ poem.content }}</p>
          <p v-if="poem.imagery?.length" class="poem-tags">
            <span class="tag" v-for="(img, i) in poem.imagery" :key="i">{{ img }}</span>
          </p>
          <div v-if="poem.translation" class="appreciation">
            <span class="appreciation-label">白话译文</span>
            <p>{{ poem.translation }}</p>
          </div>
          <div v-if="poem.meaning" class="appreciation">
            <span class="appreciation-label">诗意解读</span>
            <p>{{ poem.meaning }}</p>
          </div>
          <div v-if="poem.appreciation" class="appreciation">
            <span class="appreciation-label">赏析</span>
            <p>{{ poem.appreciation }}</p>
          </div>
          <div class="poem-actions">
            <button class="text-btn" @click="copyPoem(poem)">{{ poem.copied ? '已复制' : '复制作品' }}</button>
            <button class="text-btn" :disabled="loading" @click="generate">再来一首</button>
          </div>
        </article>

        <div v-if="loading" class="skeleton">
          <div class="skeleton-line w60"></div>
          <div class="skeleton-line w80"></div>
          <div class="skeleton-line w80"></div>
          <div class="skeleton-line w40"></div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.compose {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.compose-head {
  padding: 20px 28px 14px;
  border-bottom: 1px solid var(--border);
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

.compose-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 0;
  overflow: hidden;
}

.form-card {
  padding: 20px 22px;
  border-right: 1px solid var(--border);
  overflow-y: auto;
}

.field {
  margin-bottom: 18px;
}

.field-label {
  display: block;
  font-size: 12px;
  color: var(--muted-foreground);
  margin-bottom: 8px;
}

.field input {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--card);
  color: var(--foreground);
  font-size: 13px;
  font-family: inherit;
  outline: none;
  box-sizing: border-box;
}

.field input:focus {
  border-color: var(--foreground);
}

.seg {
  display: inline-flex;
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
}

.seg-btn {
  padding: 8px 22px;
  border: none;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 13px;
  cursor: pointer;
  font-family: inherit;
}

.seg-btn.active {
  background: var(--foreground);
  color: var(--background);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  padding: 7px 13px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--card);
  color: var(--foreground);
  font-size: 12px;
  cursor: pointer;
  font-family: inherit;
}

.chip.active {
  background: var(--foreground);
  color: var(--background);
  border-color: var(--foreground);
}

.generate-btn {
  width: 100%;
  padding: 11px;
  border: none;
  border-radius: 8px;
  background: var(--foreground);
  color: var(--background);
  font-size: 13px;
  cursor: pointer;
  font-family: inherit;
  margin-top: 4px;
}

.generate-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.error {
  margin-top: 12px;
  font-size: 12px;
  color: #c0392b;
  line-height: 1.7;
}

.results {
  padding: 22px 28px;
  overflow-y: auto;
}

.placeholder {
  text-align: center;
  padding-top: 80px;
  color: var(--muted-foreground);
}

.placeholder-icon {
  display: block;
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.placeholder-title {
  font-size: 15px;
  font-weight: 500;
  color: var(--foreground);
}

.placeholder-hint {
  display: inline-block;
  font-size: 13px;
  margin-top: 10px;
  padding: 5px 14px;
  border-radius: 8px;
  color: var(--muted-strong);
  background: rgba(255, 255, 255, 0.74);
}

.poem-card {
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--card);
  padding: 22px 26px;
  margin-bottom: 18px;
}

.poem-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.poem-title {
  font-size: 18px;
  font-weight: 500;
}

.poem-sub {
  font-size: 12px;
  color: var(--muted-foreground);
  margin-top: 4px;
}

.badge {
  flex-shrink: 0;
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 12px;
  background: var(--secondary);
  color: var(--foreground);
}

.poem-content {
  margin: 16px 0;
  font-size: 16px;
  line-height: 2.1;
  text-align: center;
  white-space: pre-wrap;
  letter-spacing: 1px;
}

.poem-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin-bottom: 14px;
}

.tag {
  font-size: 11px;
  padding: 2px 10px;
  border-radius: 10px;
  background: var(--secondary);
  color: var(--muted-foreground);
}

.appreciation {
  border-top: 1px dashed var(--border);
  padding-top: 14px;
}

.appreciation-label {
  display: inline-block;
  font-size: 11px;
  color: var(--muted-foreground);
  margin-bottom: 6px;
}

.appreciation p {
  font-size: 13px;
  line-height: 1.9;
  color: var(--foreground);
}

.poem-actions {
  display: flex;
  gap: 16px;
  margin-top: 14px;
  border-top: 1px dashed var(--border);
  padding-top: 12px;
}

.text-btn {
  border: none;
  background: transparent;
  color: var(--foreground);
  font-size: 12px;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  font-family: inherit;
}

.text-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.skeleton {
  padding: 22px 26px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--card);
}

.skeleton-line {
  height: 12px;
  border-radius: 6px;
  background: var(--secondary);
  margin-bottom: 12px;
  animation: pulse 1.2s ease-in-out infinite;
}

.skeleton-line.w40 { width: 40%; }
.skeleton-line.w60 { width: 60%; }
.skeleton-line.w80 { width: 80%; }

@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
</style>
