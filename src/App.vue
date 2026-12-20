<template>
  <div class="app">
    <header class="app-header">
      <h1 class="logo">📖 Поиск рецептов</h1>
      <nav class="nav">
        <router-link to="/" class="nav-link">Главная</router-link>
        <router-link to="/favorites" class="nav-link">Избранное</router-link>
        <router-link to="/about" class="nav-link">О проекте</router-link>
      </nav>
    </header>

    <div class="app-body">
      <aside class="sidebar">
        <h3> 📌 Категории</h3>
        <ul class="category-list">
          <li v-for="category in categories" :key="category">
            <router-link :to="`/category/${category}`">{{ category }}</router-link>
          </li>
        </ul>
      </aside>

      <main class="main-content">
        <router-view />
      </main>
    </div>

    <footer class="app-footer">
      <p>© 2026 Поиск рецептов на Vue.js</p>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRecipesStore } from './stores/recipes.js'

const store = useRecipesStore()

const categoryOrder = ['Завтраки', 'Салаты', 'Первые блюда (супы)', 'Вторые блюда', 'Десерты', 'Напитки']

const categories = computed(() => {
  const cats = new Set()
  store.recipes.forEach(r => cats.add(r.category))
  return Array.from(cats).sort((a, b) => {
    return categoryOrder.indexOf(a) - categoryOrder.indexOf(b)
  })
})
</script>
