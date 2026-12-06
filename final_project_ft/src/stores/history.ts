import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useHistoryStore = defineStore(
  'history',
  () => {
    // ID naposledy otvorených receptov, najnovší je prvý
    const recipeIds = ref<number[]>([])

    function addRecipe(id: number) {
      recipeIds.value = [id, ...recipeIds.value.filter((x) => x !== id)].slice(0, 10)
    }

    function clear() {
      recipeIds.value = []
    }

    return { recipeIds, addRecipe, clear }
  },
  { persist: true },
)