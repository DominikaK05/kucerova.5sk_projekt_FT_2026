<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePantryStore } from '@/stores/pantry'
import { useRecipesStore } from '@/stores/recipes'
import { useRecipeFilters } from '@/composables/useRecipeFilters'
import { useShowMore } from '@/composables/useShowMore'
import { sameIngredient } from '@/utils/ingredients'
import IngredientInput from '@/components/IngredientInput.vue'
import RecipeCard from '@/components/RecipeCard.vue'
import MatchIndicator from '@/components/MatchIndicator.vue'
import FilterPanel from '@/components/FilterPanel.vue'
import SortSelect from '@/components/SortSelect.vue'
import AppIcon from '@/components/AppIcon.vue'

const pantry = usePantryStore()
const recipesStore = useRecipesStore()

const SORT_OPTIONS = [
  { value: 'match', label: 'Najlepšia zhoda' },
  { value: 'missing', label: 'Najmenej chýbajúcich surovín' },
  { value: 'time', label: 'Najkratší čas' },
  { value: 'popularity', label: 'Najobľúbenejšie' },
]

const { time, categories, tastes, allergens, diets, nutrition, matches } = useRecipeFilters()
const sortBy = ref('match')

function inPantry(name: string) {
  return pantry.items.some((p) => sameIngredient(p, name))
}

// recepty po filtrovaní, s vypočítanou zhodou so špajzou
const matched = computed(() =>
  recipesStore.recipes
    .filter((r) => matches(r))
    .map((r) => {
      const have = r.ingredients.filter((i) => inPantry(i.name))
      const missing = r.ingredients.filter((i) => !inPantry(i.name)).map((i) => i.name)
      return {
        recipe: r,
        have: have.length,
        total: r.ingredients.length,
        missing,
        percent: have.length / r.ingredients.length,
      }
    })
    .filter((m) => m.have > 0),
)

const results = computed(() => {
  const list = [...matched.value]

  switch (sortBy.value) {
    case 'missing':
      list.sort((a, b) => a.missing.length - b.missing.length || b.percent - a.percent)
      break
    case 'time':
      list.sort((a, b) => a.recipe.time - b.recipe.time)
      break
    case 'popularity':
      list.sort((a, b) => b.recipe.popularity - a.recipe.popularity)
      break
    default:
      list.sort((a, b) => b.percent - a.percent || a.missing.length - b.missing.length)
  }

  return list
})

const { visible, hasMore, remaining, showMore } = useShowMore(() => results.value)
</script>

<template>
  <h1>Varíme z toho, čo mám doma</h1>
  <p class="muted">Vyber suroviny, ktoré máš po ruke, a ukážeme ti, čo z nich vieš uvariť.</p>

  <div class="pantry-input-row">
    <IngredientInput
      :selected="pantry.items"
      :suggestions="recipesStore.allIngredients"
      @add="pantry.add($event)"
      @remove="pantry.remove($event)"
    />
    <button v-if="pantry.items.length" class="btn btn-secondary btn-icon" @click="pantry.clear()">
      <AppIcon name="delete_sweep" />
      Vymazať všetko
    </button>
  </div>

  <div class="results-layout">
    <FilterPanel
      v-model:time="time"
      v-model:categories="categories"
      v-model:tastes="tastes"
      v-model:allergens="allergens"
      v-model:diets="diets"
      v-model:nutrition="nutrition"
    />

    <section class="results-main">
      <div class="results-bar">
        <p class="muted results-count">
          <template v-if="pantry.items.length">Nájdených receptov: {{ results.length }}</template>
          <template v-else>Pridaj suroviny a ukážeme ti recepty.</template>
        </p>
        <SortSelect v-model="sortBy" :options="SORT_OPTIONS" />
      </div>

      <p v-if="pantry.items.length === 0" class="empty">
        Zatiaľ si nepridala žiadnu surovinu. Začni písať do políčka vyššie.
      </p>

      <template v-else>
        <div v-if="results.length" class="grid">
          <RecipeCard v-for="m in visible" :key="m.recipe.id" :recipe="m.recipe">
            <MatchIndicator :have="m.have" :total="m.total" :missing="m.missing" />
          </RecipeCard>
        </div>
        <p v-else class="empty">
          Z týchto surovín sa zatiaľ nič nenašlo. Skús pridať ďalšie alebo zrušiť filtre.
        </p>

        <div v-if="hasMore" class="show-more">
          <button class="btn btn-secondary btn-icon" @click="showMore()">
            <AppIcon name="expand_more" />
            Zobraziť ďalšie ({{ remaining }})
          </button>
        </div>
      </template>
    </section>
  </div>
</template>