<template>
  <div class="remote-card" :class="{ 'is-highlight': isHighlight }">
    <div class="card-header">
      <h4>{{ title }}</h4>
      <span class="card-type">Vue 2.6</span>
    </div>
    
    <div class="card-body">
      <p class="content">{{ content }}</p>
      
      <div v-if="userInfo.name" class="user-info">
        <span class="label">用户:</span>
        <span class="value">{{ userInfo.name }}</span>
        <span v-if="userInfo.role" class="role">({{ userInfo.role }})</span>
      </div>
    </div>
    
    <div class="card-footer">
      <div class="counter">
        <span>计数: {{ count }}</span>
        <button @click="increment" class="btn btn-primary">+</button>
        <button @click="decrement" class="btn btn-danger">-</button>
      </div>
      
      <div class="actions">
        <button @click="handleClick" class="btn btn-outline">
          通知父应用
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RemoteCard',
  // Vue 2.6 组件传参定义
  props: {
    // 标题
    title: {
      type: String,
      default: '默认标题'
    },
    // 内容
    content: {
      type: String,
      default: '默认内容'
    },
    // 计数
    count: {
      type: Number,
      default: 0
    },
    // 用户信息对象
    userInfo: {
      type: Object,
      default: () => ({})
    },
    // 是否高亮
    isHighlight: {
      type: Boolean,
      default: false
    }
  },
  // 监听 props 变化
  watch: {
    count(newVal) {
      console.log('Count changed:', newVal)
    },
    userInfo: {
      handler(newVal) {
        console.log('User info updated:', newVal)
      },
      deep: true
    }
  },
  created() {
    console.log('RemoteCard created with props:', {
      title: this.title,
      content: this.content,
      count: this.count,
      userInfo: this.userInfo
    })
  },
  methods: {
    increment() {
      const newValue = this.count + 1
      this.$emit('increment', newValue)
    },
    decrement() {
      const newValue = this.count - 1
      this.$emit('decrement', newValue)
    },
    handleClick() {
      this.$emit('click', {
        timestamp: Date.now(),
        source: 'Vue2.6 RemoteCard'
      })
      // 通过 postMessage 通知父应用
      window.parent.postMessage({
        type: 'wujie:notify',
        data: {
          message: '子应用点击了通知按钮',
          timestamp: Date.now(),
          source: 'Vue2.6 RemoteCard'
        }
      }, '*')
    }
  }
}
</script>

<style scoped>
.remote-card {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  margin: 10px 0;
  transition: all 0.3s ease;
}

.remote-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.remote-card.is-highlight {
  border-color: #42b983;
  background: #f0f9f4;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
}

.card-header h4 {
  margin: 0;
  color: #333;
}

.card-type {
  background: #42b983;
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.card-body {
  margin-bottom: 16px;
}

.content {
  color: #666;
  line-height: 1.6;
  margin: 0 0 12px 0;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: #f5f5f5;
  border-radius: 4px;
}

.user-info .label {
  color: #999;
  font-size: 12px;
}

.user-info .value {
  font-weight: 500;
  color: #333;
}

.user-info .role {
  color: #42b983;
  font-size: 12px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #eee;
}

.counter {
  display: flex;
  align-items: center;
  gap: 10px;
}

.counter span {
  font-weight: 500;
  color: #333;
}

.btn {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.btn-primary {
  background: #42b983;
  color: white;
}

.btn-primary:hover {
  background: #3aa876;
}

.btn-danger {
  background: #ff6b6b;
  color: white;
}

.btn-danger:hover {
  background: #ee5a5a;
}

.btn-outline {
  background: transparent;
  border: 1px solid #42b983;
  color: #42b983;
}

.btn-outline:hover {
  background: #42b983;
  color: white;
}
</style>
