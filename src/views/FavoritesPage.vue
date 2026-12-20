<template>
  <div class="favorites-page">
    <h1>Избранное</h1>

    <p v-if="favorites.length === 0" class="empty">
      У вас пока нет избранных рецептов.
      <router-link to="/">Найдите что-нибудь вкусное</router-link>
    </p>

    <div v-else class="recipes-grid">
      <RecipeCard
        v-for="recipe in favorites"
        :key="recipe.id"
        :recipe="recipe"
        :isFav="true"
        @select="goToRecipe"
        @favorite="store.toggleFavorite"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useRecipesStore } from '../stores/recipes.js'
import RecipeCard from '../components/RecipeCard.vue'

const store = useRecipesStore()
const router = useRouter()
const favorites = computed(() => store.getFavoriteRecipes())
const goToRecipe = (id) => router.push({ name: 'recipe', params: { id } })
</script>

<style scoped>
.favorites-page h1 {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 25px;
  color: #212529;
}

.empty {
  color: #6c757d;
  font-size: 16px;
}

.empty a {
  color: #4CAF50;
  text-decoration: none;
  font-weight: 500;
}
</style>