<template>
  <div class="subapp-container">
    <RemoteCard title="Wujie 子应用卡片" />
    <div class="content">
      <p>这是一个通过 Wujie 微前端框架加载的子应用</p>
    </div>
  </div>
</template>

<script setup>
import RemoteCard from './components/RemoteCard.vue'
</script>

<style scoped>
.subapp-container {
  padding: 20px;
}

.content {
  margin-top: 16px;
  color: #666;
}
</style>
