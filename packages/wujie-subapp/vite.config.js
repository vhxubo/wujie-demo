import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/subapp/',
  server: {
    port: 4002,
    origin: 'http://localhost:4002'
  }
})
