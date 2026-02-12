import { createApp } from 'vue'
import App from './App.vue'

// Wujie 子应用入口
// Wujie 会通过 window.__POWERED_BY_WUJIE__ 判断是否在子应用环境中
// 并使用 bootstrap/mount/unmount 生命周期函数

if (window.__POWERED_BY_WUJIE__) {
  // 子应用环境：导出生命周期函数
  window.__WUJIE_MOUNT = () => {
    createApp(App).mount('#app')
  }

  window.__WUJIE_UNMOUNT = () => {
    const instance = window.__WUJIE_VUE_INSTANCE__
    if (instance) {
      instance.$destroy()
      instance.$el.innerHTML = ''
    }
  }

  // 立即执行挂载（开发环境热更新需要）
  window.__WUJIE_MOUNT()
} else {
  // 主应用环境：直接渲染
  createApp(App).mount('#app')
}
