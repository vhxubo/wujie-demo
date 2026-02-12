import { defineConfig } from 'vite'
import vue2 from '@vitejs/plugin-vue2'

export default defineConfig({
  plugins: [vue2()],
  base: '/',
  server: {
    port: 8082,
    cors: true,
    origin: 'http://localhost:8082',
    headers: {
      'Access-Control-Allow-Origin': '*',
      'X-Frame-Options': 'ALLOWALL'
    }
  },
  build: {
    target: 'es2015'
  }
})
