<template>
  <div v-if="recipe" class="recipe-page">
    <button @click="router.back()" class="back-btn">← Назад</button>

    <div class="recipe-header">
      <img
        v-if="recipe.image && !imageFailed"
        :src="imgUrl(recipe.image)"
        :alt="recipe.name || 'Рецепт'"
        class="recipe-photo"
        @error="imageFailed = true"
      />
      <span v-if="imageFailed" class="recipe-fallback"> Фото недоступно</span>
    </div>

    <h1>{{ recipe.name }}</h1>
    <p class="meta"> ⏱ {{ recipe.time }} • 🍽 {{ recipe.servings }} порц. • 📌 {{ recipe.category }}</p>

    <button
      class="fav-toggle"
      :class="{ 'is-fav': store.isFavorite(recipe.id) }"
      @click="store.toggleFavorite(recipe.id)"
    >
      {{ store.isFavorite(recipe.id) ? '★ В избранном' : '☆ В избранное' }}
    </button>

    <SectionBlock title="Ингредиенты">
      <ul class="ingredients">
        <li v-for="(ing, i) in recipe.ingredients" :key="i">{{ ing }}</li>
      </ul>
    </SectionBlock>

    <SectionBlock title="Приготовление">
      <ol class="steps">
        <li v-for="(step, i) in recipe.steps" :key="i">{{ step }}</li>
      </ol>
    </SectionBlock>
  </div>

  <div v-else class="not-found">
    <h2>Рецепт не найден</h2>
    <router-link to="/">На главную</router-link>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRecipesStore } from '../stores/recipes.js'
import SectionBlock from '../components/SectionBlock.vue'

const route = useRoute()
const router = useRouter()
const store = useRecipesStore()
const imageFailed = ref(false)

const imgUrl = (path) => {
  if (!path) return ''
  if (path.startsWith('http')) return path
  const base = import.meta.env.BASE_URL || '/'
  return base.replace(/\/$/, '') + (path.startsWith('/') ? path : '/' + path)
}

const recipe = computed(() => {
  const id = route.params.id
  if (!id) return null
  return store.getRecipeById(id)
})

watch(() => route.params.id, () => {
  imageFailed.value = false
})
</script>

<style scoped>
.recipe-page { max-width: 800px; }

.back-btn {
  background: none;
  border: none;
  color: #4CAF50;
  font-size: 16px;
  cursor: pointer;
  margin-bottom: 20px;
  font-weight: 500;
}
.back-btn:hover { color: #45a049; }

.recipe-header {
  border-radius: 12px;
  margin-bottom: 25px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  display: flex;
  justify-content: center;
}

.recipe-photo {
  width: 100%;
  max-height: 500px;
  object-fit: contain;
  display: block;
}

.recipe-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 320px;
  color: #999;
  font-size: 16px;
}

.recipe-page h1 {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 12px;
  color: #212529;
}

.meta {
  color: #6c757d;
  font-size: 16px;
  margin-bottom: 20px;
}

.fav-toggle {
  padding: 12px 24px;
  border: 2px solid #f5a623;
  background: #fff;
  color: #f5a623;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 500;
  margin-bottom: 30px;
  transition: all 0.2s;
}
.fav-toggle:hover { background: #f5a623; color: #fff; }
.fav-toggle.is-fav { background: #f5a623; color: #fff; }

.ingredients li {
  padding: 10px 0;
  border-bottom: 1px dashed #dee2e6;
  font-size: 18px;
}

.steps li {
  padding: 12px 0;
  line-height: 1.7;
  font-size: 18px;
}

.not-found {
  text-align: center;
  padding: 60px 20px;
}
.not-found h2 { margin-bottom: 20px; }
.not-found a {
  color: #4CAF50;
  text-decoration: none;
  font-weight: 500;
}
</style>