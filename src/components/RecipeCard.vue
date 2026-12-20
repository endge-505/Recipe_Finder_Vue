<template>
  <div class="recipe-card" @click="emit('select', recipe.id)">
    <div class="recipe-image" :style="{ backgroundColor: recipe.color }">
      <img
        v-if="recipe.image && !imageFailed"
        :src="imgUrl(recipe.image)"
        :alt="recipe.name"
        class="recipe-photo"
        @error="imageFailed = true"
      />
      <span v-if="imageFailed" class="recipe-fallback">Фото недоступно</span>
    </div>
    <div class="recipe-info">
      <span class="recipe-title">{{ recipe.name }}</span>
      <button
        class="favorite-btn"
        :class="{ 'is-favorite': isFav }"
        @click.stop="emit('favorite', recipe.id)"
        :title="isFav ? 'Убрать из избранного' : 'В избранное'"
      >
        {{ isFav ? '★' : '☆' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  recipe: { type: Object, required: true },
  isFav: { type: Boolean, default: false }
})

const emit = defineEmits(['select', 'favorite'])
const imageFailed = ref(false)

const imgUrl = (path) => {
  if (!path) return ''
  if (path.startsWith('http')) return path
  const base = import.meta.env.BASE_URL || '/'
  return base.replace(/\/$/, '') + (path.startsWith('/') ? path : '/' + path)
}
</script>

<style scoped>
.recipe-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.recipe-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 20px rgba(0,0,0,0.12);
}

.recipe-image {
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.recipe-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.recipe-fallback {
  color: #999;
  font-size: 14px;
}

.recipe-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
}

.recipe-title {
  font-weight: 600;
  color: #212529;
  font-size: 16px;
}

.favorite-btn {
  border: none;
  background: none;
  font-size: 22px;
  cursor: pointer;
  color: #dee2e6;
  transition: color 0.2s;
}

.favorite-btn:hover {
  color: #f5a623;
}

.favorite-btn.is-favorite {
  color: #f5a623;
}
</style>