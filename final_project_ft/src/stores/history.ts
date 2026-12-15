import { defineStore } from 'pinia'
import { ref } from 'vue'

const LIMIT = 10

// história sa ukladá v prehliadači, nie v účte
export const useHistoryStore = defineStore(
  'history',
  () => {
    // ID naposledy otvorených, najnovšie je prvé
    const recipeIds = ref<number[]>([])
    const articleIds = ref<number[]>([])

    function addRecipe(id: number) {
      recipeIds.value = [id, ...recipeIds.value.filter((x) => x !== id)].slice(0, LIMIT)
    }

    function addArticle(id: number) {
      articleIds.value = [id, ...articleIds.value.filter((x) => x !== id)].slice(0, LIMIT)
    }

    function clear() {
      recipeIds.value = []
      articleIds.value = []
    }

    return { recipeIds, articleIds, addRecipe, addArticle, clear }
  },
  { persist: true },
)