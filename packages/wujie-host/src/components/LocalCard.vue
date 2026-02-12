<template>
  <div class="local-card">
    <div class="card-header">
      <h3 class="card-title">{{ title }}</h3>
      <span class="local-badge">Local</span>
    </div>
    <div class="card-body">
      <slot>
        <p>本地组件卡片 - 在主应用中直接使用</p>
      </slot>
    </div>
    <div class="card-footer" v-if="showFooter">
      <span class="source">来源: wujie-host (本地)</span>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue-demi'

export default defineComponent({
  name: 'LocalCard',
  props: {
    title: {
      type: String,
      default: '本地卡片'
    },
    showFooter: {
      type: Boolean,
      default: true
    }
  }
})
</script>

<style scoped>
.local-card {
  border: 2px solid #52c41a;
  border-radius: 12px;
  padding: 20px;
  max-width: 400px;
  background: linear-gradient(135deg, #52c41a 0%, #389e0d 100%);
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

.local-badge {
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
