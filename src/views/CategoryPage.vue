<template>
  <div class="category-page">
    <h1>{{ categoryName }}</h1>

    <p v-if="!recipes || recipes.length === 0" class="empty">
      В этой категории пока нет рецептов.
    </p>

    <div v-else class="recipes-grid">
      <RecipeCard
        v-for="recipe in recipes"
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
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRecipesStore } from '../stores/recipes.js'
import RecipeCard from '../components/RecipeCard.vue'

const route = useRoute()
const router = useRouter()
const store = useRecipesStore()

const categoryName = computed(() => route.params.name || 'Категория')
const recipes = computed(() => {
  const category = route.params.name
  if (!category) return []
  return store.getRecipesByCategory(category)
})
const goToRecipe = (id) => router.push({ name: 'recipe', params: { id } })
</script>

<style scoped>
.category-page h1 { font-size: 32px; font-weight: 700; margin-bottom: 25px; color: #212529; }
.empty { color: #6c757d; font-size: 16px; }
</style>