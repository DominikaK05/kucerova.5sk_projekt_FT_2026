import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

export type FavoriteType = 'recipe' | 'article'

interface UserFavorites {
  recipeIds: number[]
  articleIds: number[]
}

export const useFavoritesStore = defineStore(
  'favorites',
  () => {
    const auth = useAuthStore()

    // obľúbené každého účtu zvlášť (podľa jeho id)
    const byUser = ref<Record<string, UserFavorites>>({})

    const current = computed<UserFavorites>(
      () => (auth.userId ? byUser.value[auth.userId] : undefined) ?? { recipeIds: [], articleIds: [] },
    )

    const recipeIds = computed(() => current.value.recipeIds)
    const articleIds = computed(() => current.value.articleIds)
    const totalCount = computed(() => recipeIds.value.length + articleIds.value.length)

    function isFavorite(type: FavoriteType, id: number) {
      const list = type === 'recipe' ? recipeIds.value : articleIds.value
      return list.includes(id)
    }

    // vráti false, ak nie je nikto prihlásený
    function toggle(type: FavoriteType, id: number): boolean {
      const uid = auth.userId
      if (!uid) return false

      const entry = byUser.value[uid] ?? { recipeIds: [], articleIds: [] }
      const key = type === 'recipe' ? 'recipeIds' : 'articleIds'
      const list = entry[key]

      entry[key] = list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
      byUser.value[uid] = { ...entry }
      return true
    }

    return { byUser, recipeIds, articleIds, totalCount, isFavorite, toggle }
  },
  { persist: { key: 'favorites-v2' } },
)