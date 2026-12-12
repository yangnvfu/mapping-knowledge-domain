import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const proxy = { '/api': process.env.POETRY_API_TARGET || 'http://127.0.0.1:8000' }

export default defineConfig({
  plugins: [vue()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy
  },
  preview: { proxy }
})
