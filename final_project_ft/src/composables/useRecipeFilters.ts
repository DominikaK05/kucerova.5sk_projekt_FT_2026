import { ref } from 'vue'
import type { Recipe } from '@/types/recipe'

// spoločná logika filtrov pre stránky Recepty a Špajza
export function useRecipeFilters() {
  const time = ref(60)
  const categories = ref<string[]>([])
  const tastes = ref<string[]>([])
  const allergens = ref<string[]>([])
  const diets = ref<string[]>([])
  const nutrition = ref<string[]>([])

  function matches(r: Recipe): boolean {
    return (
      r.time <= time.value &&
      // kategória a chuť: stačí jedna zo zvolených
      (categories.value.length === 0 || categories.value.includes(r.category)) &&
      (tastes.value.length === 0 || (r.tastes ?? []).some((t) => tastes.value.includes(t))) &&
        // alergény sa nesmú nachádzať v recepte
        !(r.allergens ?? []).some((a) => allergens.value.includes(a)) &&
        // diéta a výživa: musia platiť všetky zvolené
        [...diets.value, ...nutrition.value].every((t) => (r.tags ?? []).includes(t))
    )
  }

  return { time, categories, tastes, allergens, diets, nutrition, matches }
}