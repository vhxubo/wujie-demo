<template>
  <div id="app">
    <h1>Vue 3 App</h1>
    <Card title="Vue 3 Card Title">
      <p>This card is used in a Vue 3 application.</p>
      <p>It receives the title prop successfully!</p>
    </Card>
  </div>
</template>

<script setup>
import { Card } from 'vue2-cards'
</script>

<style>
#app {
  font-family: 'Arial', sans-serif;
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
}
</style>
