<template>
  <div class="remote-card">
    <div class="card-header">
      <h3 class="card-title">{{ title }}</h3>
      <span class="wujie-badge">Wujie Remote</span>
    </div>
    <div class="card-body">
      <slot>
        <p>默认内容 - 通过 Wujie 微前端远程加载</p>
      </slot>
    </div>
    <div class="card-footer" v-if="showFooter">
      <span class="source">来源: {{ source }}</span>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue-demi'

export default defineComponent({
  name: 'RemoteCard',
  props: {
    title: {
      type: String,
      default: '远程卡片'
    },
    showFooter: {
      type: Boolean,
      default: true
    },
    source: {
      type: String,
      default: 'wujie-subapp'
    }
  }
})
</script>

<style scoped>
.remote-card {
  border: 2px solid #409eff;
  border-radius: 12px;
  padding: 20px;
  max-width: 400px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  padding-bottom: 12px;
}

.card-title {
  margin: 0;
  font-size: 20px;
  font-weight: bold;
}

.wujie-badge {
  background: rgba(255, 255, 255, 0.2);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
}

.card-body {
  margin: 16px 0;
  font-size: 14px;
  line-height: 1.6;
}

.card-footer {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.source {
  font-size: 12px;
  opacity: 0.8;
}
</style>
