<template>
  <div class="host-container">
    <header class="host-header">
      <h1>Wujie 微前端主应用</h1>
      <p>通过 Wujie 框架远程加载 Vue 2.6 / Vue 3 子应用组件</p>
    </header>

    <main class="host-main">
      <!-- 本地组件 -->
      <section class="local-section">
        <h2>本地组件 (Vue 3)</h2>
        <LocalCard title="本地卡片" />
      </section>

      <!-- Vue 2.6 远程组件 - 带传参 -->
      <section class="remote-section">
        <h2>远程组件 (Vue 2.6) - 传参演示</h2>
        
        <!-- 收到子应用通知的提示 -->
        <div v-if="notificationMessage" class="notification-toast">
          {{ notificationMessage }}
        </div>
        
        <!-- 传参控制面板 -->
        <div class="params-panel">
          <div class="param-group">
            <label>标题:</label>
            <input v-model="vue2Params.title" type="text" placeholder="卡片标题" />
          </div>
          <div class="param-group">
            <label>内容:</label>
            <textarea v-model="vue2Params.content" placeholder="卡片内容" rows="2"></textarea>
          </div>
          <div class="param-group">
            <label>计数:</label>
            <input v-model.number="vue2Params.count" type="number" />
          </div>
          <div class="param-group">
            <label>用户名:</label>
            <input v-model="vue2Params.userInfo.name" type="text" placeholder="用户名称" />
          </div>
          <div class="param-group">
            <label>角色:</label>
            <select v-model="vue2Params.userInfo.role">
              <option value="admin">管理员</option>
              <option value="editor">编辑者</option>
              <option value="viewer">浏览者</option>
            </select>
          </div>
          <div class="param-group" style="margin-top: 12px;">
            <button @click="updateSubappParams" class="update-btn">更新子应用</button>
          </div>
        </div>

        <!-- Wujie 加载子应用，传递参数 -->
        <WujieVue
          width="100%"
          height="350px"
          name="subapp-vue2"
          url="http://localhost:8082/"
          :props="vue2Params"
          :sync="true"
          @beforeLoad="handleBeforeLoad"
          @beforeMount="handleBeforeMount"
          @afterMount="handleAfterMount"
          @beforeUnmount="handleBeforeUnmount"
          @afterUnmount="handleAfterUnmount"
        />
      </section>

      <!-- Vue 3 远程组件 -->
      <section class="remote-section">
        <h2>远程组件 (Vue 3)</h2>
        <WujieVue
          width="100%"
          height="200px"
          name="subapp"
          url="http://localhost:4002/"
          :sync="true"
        />
      </section>
    </main>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted, onUnmounted } from 'vue'
import LocalCard from './components/LocalCard.vue'
import WujieVue from 'wujie-vue3'

const vue2Params = reactive({
  title: 'Wujie 传参卡片',
  content: '这是一个通过 Wujie 从主应用传递参数到 Vue 2.6 子应用的卡片组件。',
  count: 10,
  userInfo: {
    name: '张三',
    role: 'admin'
  },
  isHighlight: true
})

// 更新子应用参数 - Wujie 会自动通过 __WUJIE_UPDATE_PROPS__ 传递
const updateSubappParams = () => {
  console.log('Params updated:', JSON.stringify(vue2Params, null, 2))
}

// 接收子应用通知
const notificationMessage = ref('')

const handleMessage = (event) => {
  if (event.data?.type === 'wujie:notify') {
    console.log('收到子应用通知:', event.data.data)
    notificationMessage.value = '收到！'
    setTimeout(() => {
      notificationMessage.value = ''
    }, 3000)
  }
}

onMounted(() => {
  window.addEventListener('message', handleMessage)
})

onUnmounted(() => {
  window.removeEventListener('message', handleMessage)
})

// Wujie 生命周期事件处理
const handleBeforeLoad = () => {
  console.log('Vue2.6 Subapp beforeLoad')
}

const handleBeforeMount = () => {
  console.log('Vue2.6 Subapp beforeMount')
}

const handleAfterMount = () => {
  console.log('Vue2.6 Subapp afterMount')
}

const handleBeforeUnmount = () => {
  console.log('Vue2.6 Subapp beforeUnmount')
}

const handleAfterUnmount = () => {
  console.log('Vue2.6 Subapp afterUnmount')
}
</script>

<style scoped>
.host-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: white;
  padding: 40px;
}

.host-header {
  text-align: center;
  margin-bottom: 40px;
}

.host-header h1 {
  font-size: 32px;
  margin-bottom: 12px;
}

.host-header p {
  color: #8892b0;
}

.host-main {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
}

.local-section,
.remote-section {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 24px;
  backdrop-filter: blur(10px);
}

.local-section h2,
.remote-section h2 {
  font-size: 18px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.params-panel {
  background: rgba(0, 0, 0, 0.2);
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 16px;
}

.param-group {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.param-group:last-child {
  margin-bottom: 0;
}

.param-group label {
  min-width: 60px;
  color: #8892b0;
  font-size: 14px;
}

.param-group input,
.param-group textarea,
.param-group select {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 14px;
}

.param-group input:focus,
.param-group textarea:focus,
.param-group select:focus {
  outline: none;
  border-color: #42b983;
}

.param-group textarea {
  resize: vertical;
  min-height: 40px;
}

.update-btn {
  flex: 1;
  padding: 10px 20px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
}

.update-btn:hover {
  background: #3aa876;
  transform: translateY(-1px);
}

.notification-toast {
  background: #42b983;
  color: white;
  padding: 12px 20px;
  border-radius: 8px;
  margin-bottom: 16px;
  text-align: center;
  font-weight: 500;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
