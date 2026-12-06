import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePantryStore = defineStore(
  'pantry',
  () => {
    const items = ref<string[]>([])

    function add(name: string) {
      const n = name.trim().toLowerCase()
      if (n !== '' && !items.value.includes(n)) {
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