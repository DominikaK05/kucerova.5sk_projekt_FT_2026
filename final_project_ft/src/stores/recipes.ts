import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import recipesData from '@/data/recipes.json'
import type { Recipe, RawRecipe } from '@/types/recipe'
import { useProfileStore } from '@/stores/profile'
import { sameIngredient, toIngredient } from '@/utils/ingredients'

export const useRecipesStore = defineStore('recipes', () => {
  // suroviny z JSON premení na jednotný tvar (názov, množstvo, text)
  const recipes = ref<Recipe[]>(
    (recipesData as unknown as RawRecipe[]).map((r) => ({
      ...r,
      ingredients: (r.ingredients ?? []).map(toIngredient),
    })),
  )
  const profile = useProfileStore()

  const topRecipes = computed(() =>
    [...recipes.value].sort((a, b) => b.popularity - a.popularity).slice(0, 3),
  )

  // recepty, ktoré vyhovujú obmedzeniam z profilu
  const safeRecipes = computed(() =>
  recipes.value.filter(
    (r) =>
      !(r.allergens ?? []).some((a) => profile.allergens.includes(a)) &&
      profile.diets.every((d) => (r.tags ?? []).includes(d)),
    ),
  )

  // všetky suroviny zo všetkých receptov, rôzne tvary jednej suroviny sa počítajú raz
  const allIngredients = computed(() => {
    const unique: string[] = []

    for (const recipe of recipes.value) {
      for (const ingredient of recipe.ingredients) {
        if (!unique.some((u) => sameIngredient(u, ingredient.name))) {
          unique.push(ingredient.name)
        }
      }
    }

    return unique.sort((a, b) => a.localeCompare(b, 'sk'))
  })

  function getById(id: number) {
    return recipes.value.find((r) => r.id === id)
  }

  return { recipes, topRecipes, safeRecipes, allIngredients, getById }
})