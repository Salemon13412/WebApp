<template>
  <footer class="app-footer">
    <div class="container">
      <p>&copy; {{ currentYear }} Vue 3 SPA Application. Всі права захищені.</p>
      <p class="footer-info">Цей застосунок демонструє використання Vue 3, Composition API та Vue Router.</p>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.app-footer {
  background-color: #2c3e50;
  color: white;
  padding: 2rem 0;
  margin-top: auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
}

.footer-info {
  margin-top: 10px;
  font-size: 0.9rem;
  opacity: 0.8;
}
</style>