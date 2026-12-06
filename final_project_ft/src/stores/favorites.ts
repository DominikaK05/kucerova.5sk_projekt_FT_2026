import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'

export type FavoriteType = 'recipe' | 'article'

export const useFavoritesStore = defineStore(
  'favorites',
  () => {
    const recipeIds = ref<number[]>([])
    const articleIds = ref<number[]>([])

    function listFor(type: FavoriteType): Ref<number[]> {
      return type === 'recipe' ? recipeIds : articleIds
    }

    function isFavorite(type: FavoriteType, id: number) {
      return listFor(type).value.includes(id)
    }

    function toggle(type: FavoriteType, id: number) {
      const list = listFor(type)
      if (list.value.includes(id)) {
        list.value = list.value.filter((x) => x !== id)
      } else {
        list.value = [...list.value, id]
      }
    }

    const totalCount = computed(() => recipeIds.value.length + articleIds.value.length)

    return { recipeIds, articleIds, isFavorite, toggle, totalCount }
  },
  { persist: true },
)