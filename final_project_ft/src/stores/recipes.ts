import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import recipesData from '@/data/recipes.json'
import type { Recipe } from '@/types/recipe'
import { useProfileStore } from '@/stores/profile'

export const useRecipesStore = defineStore('recipes', () => {
  const recipes = ref<Recipe[]>(recipesData as Recipe[])
  const profile = useProfileStore()

  const topRecipes = computed(() =>
    [...recipes.value].sort((a, b) => b.popularity - a.popularity).slice(0, 3),
  )

  // recepty, ktoré vyhovujú obmedzeniam z profilu
  const safeRecipes = computed(() =>
    recipes.value.filter(
      (r) =>
        !r.allergens.some((a) => profile.allergens.includes(a)) &&
        profile.diets.every((d) => r.tags.includes(d)),
    ),
  )

  function getById(id: number) {
    return recipes.value.find((r) => r.id === id)
  }

  return { recipes, topRecipes, safeRecipes, getById }
})