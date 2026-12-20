import { useLocalStorage } from '../composables/useLocalStorage.js'
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { RECIPES_DATABASE } from '../data/recipes.js'

export const useRecipesStore = defineStore('recipes', () => {
  const recipes = ref(RECIPES_DATABASE)
  const searchQuery = ref('')
  const foundRecipes = ref([])
  const isLoading = ref(false)
  const error = ref('')
  const favorites = useLocalStorage('favorites', [])

  const filteredRecipes = computed(() => {
    const query = searchQuery.value.toLowerCase().trim()
    if (!query) return recipes.value
    return recipes.value.filter(r =>
      r.name.toLowerCase().includes(query) ||
      r.ingredients.some(i => i.toLowerCase().includes(query))
    )
  })

  const getRecipesByCategory = (category) => {
    return recipes.value.filter(r => r.category === category)
  }

  const getRecipeById = (id) => {
    return recipes.value.find(r => r.id === Number(id))
  }

  const toggleFavorite = (id) => {
    const index = favorites.value.indexOf(id)
    if (index === -1) favorites.value.push(id)
    else favorites.value.splice(index, 1)
    localStorage.setItem('favorites', JSON.stringify(favorites.value))
  }

  const isFavorite = (id) => favorites.value.includes(id)

  const getFavoriteRecipes = () => {
    return recipes.value.filter(r => favorites.value.includes(r.id))
  }

  const searchRecipes = (query) => {
    return new Promise((resolve, reject) => {
      isLoading.value = true
      error.value = ''

      setTimeout(() => {
        try {
          if (!query || !query.trim()) {
            foundRecipes.value = []
            isLoading.value = false
            resolve([])
            return
          }
          const q = query.toLowerCase().trim()
          const results = recipes.value.filter(r =>
            r.name.toLowerCase().includes(q) ||
            r.ingredients.some(i => i.toLowerCase().includes(q))
          )
          foundRecipes.value = results
          isLoading.value = false
          resolve(results)
        } catch (e) {
          error.value = 'Ошибка при поиске. Попробуйте ещё раз.'
          isLoading.value = false
          reject(e)
        }
      }, 500)
    })
  }

  return {
    recipes, searchQuery, foundRecipes, isLoading, error, favorites,
    filteredRecipes, getRecipesByCategory, getRecipeById,
    toggleFavorite, isFavorite, getFavoriteRecipes, searchRecipes
  }
})