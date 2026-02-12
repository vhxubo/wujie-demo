<template>
  <div id="app">
    <h1>Vue 2.6 App</h1>
    <Card title="Vue 2.6 Card Title">
      <p>This card is used in a Vue 2.6 application.</p>
      <p>It receives the title prop successfully!</p>
    </Card>
  </div>
</template>

<script>
import { Card } from 'vue2-cards'

export default {
  name: 'App',
  components: {
    Card
  }
}
</script>

<style>
#app {
  font-family: 'Arial', sans-serif;
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
}
</style>
