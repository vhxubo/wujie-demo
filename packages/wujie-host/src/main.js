import { createApp } from 'vue'
import App from './App.vue'

// 配置 Wujie
import WujieVue from 'wujie-vue3'

const { setupApp, bus } = WujieVue

createApp(App).use(WujieVue).mount('#app')

// 预加载子应用
setupApp({
  name: 'subapp',
  url: 'http://localhost:4002/subapp/',
  exec: true,
  alivepath: '/',
})
