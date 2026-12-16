<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useRecipesStore } from '@/stores/recipes'
import { useRecipeFilters } from '@/composables/useRecipeFilters'
import { useShowMore } from '@/composables/useShowMore'
import { normalize, sameIngredient } from '@/utils/ingredients'
import RecipeCard from '@/components/RecipeCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import FilterPanel from '@/components/FilterPanel.vue'
import SortSelect from '@/components/SortSelect.vue'
import AppIcon from '@/components/AppIcon.vue'

const store = useRecipesStore()
const route = useRoute()

const SORT_OPTIONS = [
  { value: 'popularity', label: 'Najobľúbenejšie' },
  { value: 'time', label: 'Najkratší čas' },
  { value: 'name', label: 'Podľa názvu (A–Z)' },
]

const { time, categories, tastes, allergens, diets, nutrition, matches } = useRecipeFilters()
const search = ref('')
const sortBy = ref('popularity')

// adresa /recipes?kategoria=dezerty vopred vyberie kategóriu
watch(
  () => route.query.kategoria,
  (k) => {
    categories.value = typeof k === 'string' ? [k] : []
  },
  { immediate: true },
)

const results = computed(() => {
  const q = normalize(search.value)

  const list = store.recipes.filter(
    (r) =>
      matches(r) &&
      (q === '' ||
        normalize(r.name).includes(q) ||
        r.ingredients.some(
          (i) => normalize(i.name).includes(q) || sameIngredient(i.name, search.value),
        )),
  )

  switch (sortBy.value) {
    case 'time':
      list.sort((a, b) => a.time - b.time)
      break
    case 'name':
      list.sort((a, b) => a.name.localeCompare(b.name, 'sk'))
      break
    default:
      list.sort((a, b) => b.popularity - a.popularity)
  }

  return list
})

const { visible, hasMore, remaining, showMore } = useShowMore(() => results.value)
</script>

<template>
  <h1>Recepty</h1>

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
        <SearchBar v-model="search" placeholder="Názov alebo surovina..." />
        <SortSelect v-model="sortBy" :options="SORT_OPTIONS" />
      </div>

      <p class="muted results-count">Nájdených receptov: {{ results.length }}</p>

      <div v-if="results.length" class="grid">
        <RecipeCard v-for="r in visible" :key="r.id" :recipe="r" />
      </div>
      <p v-else class="empty">Nenašli sa žiadne recepty. Skús zmeniť filtre.</p>

      <div v-if="hasMore" class="show-more">
        <button class="btn btn-secondary btn-icon" @click="showMore()">
          <AppIcon name="expand_more" />
          Zobraziť ďalšie ({{ remaining }})
        </button>
      </div>
    </section>
  </div>
</template>