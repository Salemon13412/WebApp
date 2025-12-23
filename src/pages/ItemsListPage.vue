<template>
  <div class="items-list-page">
    <h1>Каталог проєктів</h1>
    <p class="page-description">Список всіх доступних проєктів у нашому каталозі</p>
    
    <div v-if="loading" class="loading">Завантаження...</div>
    
    <div v-else-if="error" class="error">{{ error }}</div>
    
    <div v-else class="items-grid">
      <div 
        v-for="item in items" 
        :key="item.id" 
        class="item-card"
        @click="goToItem(item.id)"
      >
        <div class="item-card-content">
          <h3>{{ item.title }}</h3>
          <p class="item-description">{{ item.description }}</p>
          <div class="item-meta">
            <span class="item-category">{{ item.category }}</span>
            <span class="item-date">{{ formatDate(item.date) }}</span>
          </div>
        </div>
        <div class="item-card-footer">
          <span class="view-details">Детальніше →</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const items = ref([])
const loading = ref(true)
const error = ref(null)

const fetchItems = async () => {
  try {
    loading.value = true
    // Завантаження даних з public/data.json
    const response = await fetch('/data.json')
    
    if (!response.ok) {
      throw new Error('Не вдалося завантажити дані')
    }
    
    const data = await response.json()
    items.value = data.items
  } catch (err) {
    error.value = err.message
    console.error('Помилка завантаження:', err)
  } finally {
    loading.value = false
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('uk-UA')
}

const goToItem = (id) => {
  router.push(`/items/${id}`)
}

onMounted(() => {
  fetchItems()
})
</script>

<style scoped>
.items-list-page {
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.page-description {
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.loading, .error {
  text-align: center;
  padding: 3rem;
  font-size: 1.2rem;
}

.error {
  color: #e74c3c;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.item-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.item-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0,0,0,0.15);
}

.item-card-content {
  padding: 1.5rem;
}

.item-card h3 {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 0.5rem;
}

.item-description {
  color: #555;
  line-height: 1.5;
  margin-bottom: 1rem;
}

.item-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: #7f8c8d;
}

.item-category {
  background-color: #ecf0f1;
  padding: 4px 8px;
  border-radius: 4px;
}

.item-card-footer {
  background-color: #f8f9fa;
  padding: 1rem 1.5rem;
  border-top: 1px solid #eee;
}

.view-details {
  color: #42b983;
  font-weight: 500;
}
</style>