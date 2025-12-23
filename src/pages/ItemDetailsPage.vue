<template>
  <div class="item-details-page">
    <div v-if="loading" class="loading">Завантаження...</div>
    
    <div v-else-if="error" class="error">{{ error }}</div>
    
    <div v-else-if="item" class="item-details">
      <router-link to="/items" class="back-link">
        ← Назад до каталогу
      </router-link>
      
      <article class="item-content">
        <header class="item-header">
          <h1>{{ item.title }}</h1>
          <div class="item-meta">
            <span class="item-category">{{ item.category }}</span>
            <span class="item-date">{{ formatDate(item.date) }}</span>
          </div>
        </header>
        
        <div class="item-description">
          <h3>Опис</h3>
          <p>{{ item.description }}</p>
        </div>
        
        <div class="item-full-content">
          <h3>Детальний вміст</h3>
          <p>{{ item.content }}</p>
        </div>
        
        <div class="item-info">
          <div class="info-card">
            <h4>ID проєкту</h4>
            <p>#{{ item.id }}</p>
          </div>
          <div class="info-card">
            <h4>Категорія</h4>
            <p>{{ item.category }}</p>
          </div>
          <div class="info-card">
            <h4>Дата створення</h4>
            <p>{{ formatDate(item.date) }}</p>
          </div>
        </div>
      </article>
    </div>
    
    <div v-else class="not-found">
      <h2>Проєкт не знайдено</h2>
      <p>На жаль, проєкт з таким ID не існує.</p>
      <router-link to="/items" class="back-button">
        Повернутися до каталогу
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const item = ref(null)
const loading = ref(true)
const error = ref(null)

const fetchItem = async () => {
  try {
    loading.value = true
    error.value = null
    
    const response = await fetch('/data.json')
    
    if (!response.ok) {
      throw new Error('Не вдалося завантажити дані')
    }
    
    const data = await response.json()
    const itemId = parseInt(route.params.id)
    
    const foundItem = data.items.find(item => item.id === itemId)
    
    if (foundItem) {
      item.value = foundItem
    } else {
      item.value = null
    }
  } catch (err) {
    error.value = err.message
    console.error('Помилка завантаження:', err)
  } finally {
    loading.value = false
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('uk-UA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

onMounted(() => {
  fetchItem()
})

// Слідкуємо за змінами параметра id у маршруті
watch(
  () => route.params.id,
  () => {
    fetchItem()
  }
)
</script>

<style scoped>
.item-details-page {
  max-width: 800px;
  margin: 0 auto;
}

.loading, .error, .not-found {
  text-align: center;
  padding: 3rem;
}

.error {
  color: #e74c3c;
}

.not-found h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.back-link {
  display: inline-block;
  color: #42b983;
  text-decoration: none;
  margin-bottom: 2rem;
  font-weight: 500;
}

.back-link:hover {
  text-decoration: underline;
}

.item-content {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.item-header {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f0f0f0;
}

.item-header h1 {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 1rem;
}

.item-meta {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.item-category {
  background-color: #42b983;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.9rem;
}

.item-date {
  color: #7f8c8d;
  font-size: 0.9rem;
}

.item-description, .item-full-content {
  margin-bottom: 2rem;
}

.item-description h3, .item-full-content h3 {
  color: #34495e;
  margin-bottom: 1rem;
}

.item-description p, .item-full-content p {
  line-height: 1.6;
  color: #555;
}

.item-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #eee;
}

.info-card {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 6px;
}

.info-card h4 {
  color: #7f8c8d;
  margin-top: 0;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.info-card p {
  margin: 0;
  color: #2c3e50;
  font-weight: 500;
}

.back-button {
  display: inline-block;
  background-color: #42b983;
  color: white;
  padding: 10px 20px;
  border-radius: 4px;
  text-decoration: none;
  margin-top: 1rem;
  transition: background-color 0.3s;
}

.back-button:hover {
  background-color: #3aa876;
}
</style>