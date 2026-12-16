import { computed } from 'vue'
import type { Recipe } from '@/types/recipe'
import { useRecipesStore } from '@/stores/recipes'
import { useFavoritesStore } from '@/stores/favorites'
import { useHistoryStore } from '@/stores/history'
import { useProfileStore } from '@/stores/profile'

// tipy na recepty podľa preferencií, obľúbených a naposledy pozretých
export function useRecommendations(limit = 4) {
  const recipesStore = useRecipesStore()
  const favorites = useFavoritesStore()
  const history = useHistoryStore()
  const profile = useProfileStore()

  const hasPreferences = computed(
    () => profile.allergens.length > 0 || profile.diets.length > 0,
  )

  const tips = computed<Recipe[]>(() => {
    // recepty, ktoré používateľ pozná: obľúbené a naposledy pozreté
    const knownIds = new Set([...favorites.recipeIds, ...history.recipeIds])
    const known = recipesStore.recipes.filter((r) => knownIds.has(r.id))

    // kategórie a chute, ktoré sa mu páčia
    const categories = new Set(known.map((r) => r.category))
    const tastes = new Set(known.flatMap((r) => r.tastes))

    return (
      recipesStore.safeRecipes // už vyradí alergény a diéty z profilu
        .filter((r) => !favorites.recipeIds.includes(r.id))
        .map((r) => ({
          recipe: r,
          score:
            r.popularity / 100 +
            (categories.has(r.category) ? 0.5 : 0) +
            r.tastes.filter((t) => tastes.has(t)).length * 0.15,
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((x) => x.recipe)
    )
  })

  return { tips, hasPreferences }
}