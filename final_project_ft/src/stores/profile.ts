import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useProfileStore = defineStore(
  'profile',
  () => {
    const allergens = ref<string[]>([])
    const diets = ref<string[]>([])

    function reset() {
      allergens.value = []
      diets.value = []
    }

    return { allergens, diets, reset }
  },
  { persist: true },
)