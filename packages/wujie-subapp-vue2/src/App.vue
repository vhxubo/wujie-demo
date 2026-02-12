<template>
  <div class="subapp-container">
    <div class="subapp-header">
      <h3>Vue 2.6 子应用</h3>
      <span class="badge">Vue 2.6</span>
    </div>

    <RemoteCard
      :title="wujieData.title || '默认标题'"
      :content="wujieData.content || '默认内容'"
      :count="wujieData.count || 0"
      :user-info="wujieData.userInfo || {}"
      @increment="handleIncrement"
      @decrement="handleDecrement"
    />

    <div class="counter-display">
      <p>当前计数: {{ wujieData.count }}</p>
    </div>
  </div>
</template>

<script>
import RemoteCard from "./components/RemoteCard.vue";
import WujieVue from "wujie-vue2";

export default {
  name: "App",
  components: {
    RemoteCard,
  },
  data() {
    return {
      wujieData: { count: 0 },
    };
  },
  created() {
    if (this.$root.wujieData) {
      this.wujieData = this.$root.wujieData;
    }
  },
  mounted() {
    $wujie.bus.$on("wujie:info", (value) => {
      this.wujieData = value;
    });
  },
  beforeDestroy() {
    $wujie.bus.$off("wujie:info");
  },
  methods: {
    handleIncrement(value) {
      this.wujieData.count++;
      $wujie.bus.$emit("updateInfo", this.wujieData);
    },
    handleDecrement(value) {
      this.wujieData.count--;
      $wujie.bus.$emit("updateInfo", this.wujieData);
    },
  },
};
</script>

<style scoped>
.subapp-container {
  padding: 20px;
  border: 2px dashed #42b983;
  border-radius: 8px;
  margin: 10px;
  background: #f0f9f4;
}

.subapp-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.subapp-header h3 {
  margin: 0;
  color: #42b983;
}

.badge {
  background: #42b983;
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.counter-display {
  margin-top: 15px;
  padding: 10px;
  background: white;
  border-radius: 4px;
}

.counter-display p {
  margin: 5px 0;
  color: #666;
}
</style>
