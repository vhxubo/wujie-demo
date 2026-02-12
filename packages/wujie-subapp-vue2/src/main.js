import Vue from 'vue'
import App from './App.vue'

// 默认参数
const defaultData = {
  title: 'Wujie 传参卡片',
  content: '这是一个通过 Wujie 从主应用传递参数到 Vue 2.6 子应用的卡片组件。',
  count: 10,
  userInfo: { name: '张三', role: 'admin' },
  isHighlight: true
}

let vm = null

// 更新数据的函数
const updateData = (props) => {
  if (vm && props) {
    Object.keys(props).forEach(key => {
      Vue.set(vm.wujieData, key, props[key])
    })
    console.log('Vue2.6 Subapp data updated:', JSON.stringify(vm.wujieData, null, 2))
  }
}

// Wujie 子应用入口
if (window.__POWERED_BY_WUJIE__) {
  window.__WUJIE_UPDATE_PROPS__ = (props) => {
    console.log('__WUJIE_UPDATE_PROPS__ called with:', props)
    updateData(props)
  }

  window.__WUJIE_MOUNT = () => {
    const wujieData = window.__WUJIE_PROPS__
      ? { ...defaultData, ...window.__WUJIE_PROPS__ }
      : { ...defaultData }
    
    vm = new Vue({
      data: { wujieData },
      render: h => h(App)
    }).$mount('#app')
    
    console.log('Vue2.6 Subapp mounted with data:', JSON.stringify(wujieData, null, 2))
  }

  window.__WUJIE_UNMOUNT = () => {
    if (vm) {
      vm.$destroy()
      vm.$el.innerHTML = ''
      vm = null
    }
  }

  window.__WUJIE_MOUNT()
} else {
  new Vue({
    render: h => h(App)
  }).$mount('#app')
}
