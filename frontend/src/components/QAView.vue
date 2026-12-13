<script setup>
import { ref, nextTick } from 'vue'
import { askQuestion, fetchPoems } from '../api/index.js'
import qaIcon from '../assets/icons/qa.png'

const emit = defineEmits(['show-poem'])

const input = ref('')
const messages = ref([])
const loading = ref(false)
const listEl = ref(null)

const suggestions = [
  '李白写过哪些诗？',
  '哪些诗词包含"月"意象？',
  '思乡题材有哪些作品？',
  '王维的《相思》用了什么意象？'
]

/**
 * 滚动到底部
 */
async function scrollToBottom() {
  await nextTick()
  if (listEl.value) listEl.value.scrollTop = listEl.value.scrollHeight
}

/**
 * 发送消息并获取回答
 * @param {string} text - 问题文本
 */
async function send(text) {
  const q = (text || input.value).trim()
  if (!q || loading.value) return

  messages.value.push({ role: 'user', text: q })
  input.value = ''
  loading.value = true
  await scrollToBottom()

  const res = await askQuestion(q)
  messages.value.push({ role: 'assistant', text: res.answer, relatedPoemId: res.relatedPoemId })
  loading.value = false
  await scrollToBottom()
}

/**
 * 点击推荐问题
 * @param {string} q - 推荐问题
 */
function useSuggestion(q) {
  send(q)
}

/**
 * 点击回答中关联的作品
 * @param {string} poemId - 诗词 id
 */
async function showPoem(poemId) {
  const list = await fetchPoems()
  const poem = list.find(p => p.id === poemId)
  if (poem) emit('show-poem', poem)
}
</script>

<template>
  <div class="qa">
    <div class="qa-head">
      <h2 class="page-title">诗词问答</h2>
      <p class="page-sub">用自然语言提问，系统从知识图谱中检索答案</p>
    </div>

    <div ref="listEl" class="messages">
      <div v-if="messages.length === 0" class="welcome">
        <img class="welcome-icon" :src="qaIcon" alt="诗词问答" />
        <p class="welcome-title">有什么想了解的诗词？</p>
        <p class="welcome-hint">点击下方推荐问题，或直接输入你的问题</p>
        <div class="suggestions">
          <button
            v-for="s in suggestions"
            :key="s"
            class="suggestion"
            @click="useSuggestion(s)"
          >
            {{ s }}
          </button>
        </div>
      </div>

      <div
        v-for="(msg, index) in messages"
        :key="index"
        class="message"
        :class="msg.role"
      >
        <div class="bubble">{{ msg.text }}</div>
        <button
          v-if="msg.relatedPoemId"
          class="related-link"
          @click="showPoem(msg.relatedPoemId)"
        >
          查看关联作品 →
        </button>
      </div>

      <div v-if="loading" class="message assistant">
        <div class="bubble typing">正在检索知识图谱...</div>
      </div>
    </div>

    <div class="input-area">
      <input
        v-model="input"
        type="text"
        placeholder="输入你的问题，例如：李白写过哪些诗？"
        @keyup.enter="send()"
      />
      <button class="send-btn" :disabled="loading || !input.trim()" @click="send()">
        发送
      </button>
    </div>
  </div>
</template>

<style scoped>
.qa {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.qa-head {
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

.messages {
  flex: 1;
  overflow-y: auto;
  padding: 24px 28px;
}

.welcome {
  text-align: center;
  padding-top: 60px;
}

.welcome-icon {
  display: block;
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.welcome-title {
  font-size: 16px;
  font-weight: 500;
}

.welcome-hint {
  display: inline-block;
  font-size: 13px;
  color: var(--muted-strong);
  margin-top: 10px;
  padding: 5px 14px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.74);
}

.suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-top: 24px;
  max-width: 620px;
  margin-left: auto;
  margin-right: auto;
}

.suggestion {
  border: 1px solid var(--border);
  border-radius: 18px;
  background: var(--card);
  color: var(--foreground);
  font-size: 12px;
  padding: 8px 14px;
  cursor: pointer;
  font-family: inherit;
}

.suggestion:hover {
  background: var(--secondary);
}

.message {
  display: flex;
  flex-direction: column;
  margin-bottom: 18px;
  max-width: 75%;
}

.message.user {
  align-self: flex-end;
  align-items: flex-end;
}

.message.assistant {
  align-self: flex-start;
  align-items: flex-start;
}

.bubble {
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 13px;
  line-height: 1.8;
}

.message.user .bubble {
  background: var(--foreground);
  color: var(--background);
  border-bottom-right-radius: 4px;
}

.message.assistant .bubble {
  background: var(--secondary);
  color: var(--foreground);
  border-bottom-left-radius: 4px;
}

.typing {
  color: var(--muted-foreground);
}

.related-link {
  margin-top: 8px;
  border: none;
  background: transparent;
  color: var(--foreground);
  font-size: 12px;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
}

.input-area {
  display: flex;
  gap: 10px;
  padding: 16px 28px;
  border-top: 1px solid var(--border);
}

.input-area input {
  flex: 1;
  padding: 11px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--card);
  color: var(--foreground);
  font-size: 13px;
  font-family: inherit;
  outline: none;
}

.input-area input:focus {
  border-color: var(--foreground);
}

.send-btn {
  padding: 0 22px;
  border: none;
  border-radius: 8px;
  background: var(--foreground);
  color: var(--background);
  font-size: 13px;
  cursor: pointer;
  font-family: inherit;
}

.send-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
