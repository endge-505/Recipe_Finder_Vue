<template>
  <div class="home">
    <h1>🍽 Поиск рецептов</h1>
    <p class="subtitle">Введите название продукта или блюда </p>

    <div class="search-box">
      <input
        v-model="store.searchQuery"
        @input="doSearch"
        type="text"
        placeholder="Например: яблоко, банан, клубника"
        class="search-input"
      />
      <button @click="clearSearch" class="clear-btn">Очистить</button>
    </div>

    <div v-if="store.isLoading" class="status">Ищем рецепты...</div>
    <div v-else-if="store.error" class="status error">{{ store.error }}</div>
    <div v-else-if="store.searchQuery && store.foundRecipes.length === 0" class="status">
      Ничего не найдено. Попробуйте: яблоко, банан, клубника.
    </div>

    <div v-else class="recipes-grid">
      <RecipeCard
        v-for="recipe in store.foundRecipes"
        :key="recipe.id"
        :recipe="recipe"
        :isFav="store.isFavorite(recipe.id)"
        @select="goToRecipe"
        @favorite="store.toggleFavorite"
      />
    </div>
  </div>
</template>

<script setup>
import { watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useRecipesStore } from '../stores/recipes.js'
import RecipeCard from '../components/RecipeCard.vue'

const store = useRecipesStore()
const router = useRouter()

const doSearch = () => {
  store.searchRecipes(store.searchQuery)
}

const clearSearch = () => {
  store.searchQuery = ''
  store.foundRecipes = []
  localStorage.removeItem('lastSearch')
}

const goToRecipe = (id) => {
  router.push({ name: 'recipe', params: { id } })
}

watch(() => store.searchQuery, (newVal) => {
  localStorage.setItem('lastSearch', newVal)
})

onMounted(() => {
  const saved = localStorage.getItem('lastSearch')
  if (saved) {
    store.searchQuery = saved
    doSearch()
  }
})
</script>

<style scoped>
.home h1 {
  font-size: 40px;
  font-weight: 700;
  margin-bottom: 8px;
  color: #212529;
}

.subtitle {
  color: #6c757d;
  font-size: 16px;
  margin-bottom: 25px;
}

.search-box {
  display: flex;
  gap: 12px;
  margin-bottom: 25px;
}

.search-input {
  flex: 1;
  padding: 14px 18px;
  font-size: 16px;
  border: 2px solid #dee2e6;
  border-radius: 8px;
  font-family: inherit;
  transition: border-color 0.2s;
}

.search-input:focus {
  border-color: #4CAF50;
  outline: none;
}

.clear-btn {
  padding: 14px 24px;
  border: none;
  background: #e57373;
  color: #fff;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 500;
  transition: background 0.2s;
}

.clear-btn:hover {
  background: #ef5350;
}
</style>