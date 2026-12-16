import { defineStore } from 'pinia'
import { ref } from 'vue'
import { sameIngredient } from '@/utils/ingredients'

export const usePantryStore = defineStore(
  'pantry',
  () => {
    const items = ref<string[]>([])

    function add(name: string) {
      const n = name.trim().toLowerCase()

      // rôzne tvary tej istej suroviny sa nepridajú dvakrát
      if (n !== '' && !items.value.some((i) => sameIngredient(i, n))) {
        items.value = [...items.value, n]
      }
    }

    function remove(name: string) {
      items.value = items.value.filter((i) => i !== name)
    }

    function clear() {
      items.value = []
    }

    return { items, add, remove, clear }
  },
  { persist: true },
)