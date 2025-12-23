<template>
  <div class="home-page">
    <h1>Ласкаво просимо до Vue 3 SPA</h1>
    
    <section class="intro-section">
      <h2>Про застосунок</h2>
      <p>
        Це демонстраційний SPA (Single Page Application), побудований з використанням:
      </p>
      <ul class="features-list">
        <li>Vue 3 з Composition API</li>
        <li>Vue Router для навігації</li>
        <li>Vite для збірки та розробки</li>
        <li>Динамичні маршрути та параметри</li>
      </ul>
    </section>

    <section class="features-section">
      <h2>Можливості застосунку</h2>
      <div class="features-grid">
        <div class="feature-card">
          <h3>Головна сторінка</h3>
          <p>Опис застосунку та його можливостей</p>
        </div>
        <div class="feature-card">
          <h3>Каталог елементів</h3>
          <p>Список проєктів з можливістю перегляду деталей</p>
        </div>
        <div class="feature-card">
          <h3>Детальний перегляд</h3>
          <p>Повна інформація про кожен елемент каталогу</p>
        </div>
      </div>
    </section>

    <section class="navigation-section">
      <router-link to="/items" class="cta-button">
        Перейти до каталогу
      </router-link>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home-page {
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  color: #2c3e50;
  margin-bottom: 2rem;
}

h2 {
  color: #34495e;
  margin: 1.5rem 0 1rem;
}

.intro-section {
  background-color: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.features-list {
  list-style-type: none;
  padding-left: 0;
}

.features-list li {
  padding: 8px 0;
  position: relative;
  padding-left: 25px;
}

.features-list li:before {
  content: "✓";
  color: #42b983;
  position: absolute;
  left: 0;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.feature-card {
  background: white;
  border: 1px solid #eaeaea;
  border-radius: 8px;
  padding: 1.5rem;
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.feature-card h3 {
  color: #2c3e50;
  margin-top: 0;
}

.navigation-section {
  text-align: center;
  margin-top: 3rem;
  padding: 2rem;
  background-color: #f8f9fa;
  border-radius: 8px;
}

.cta-button {
  display: inline-block;
  background-color: #42b983;
  color: white;
  padding: 12px 30px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: bold;
  transition: background-color 0.3s;
}

.cta-button:hover {
  background-color: #3aa876;
}
</style>