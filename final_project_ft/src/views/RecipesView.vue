<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRecipesStore } from '@/stores/recipes'
import { useProfileStore } from '@/stores/profile'
import { ALLERGENS, DIETS } from '@/data/options'
import RecipeCard from '@/components/RecipeCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import CheckboxGroup from '@/components/CheckboxGroup.vue'

const store = useRecipesStore()
const profile = useProfileStore()

// filtre sú lokálne a dostupné pre každého návštevníka
const search = ref('')
const maxTime = ref(60)
const allergens = ref<string[]>([])
const diets = ref<string[]>([])

// má používateľ v profile niečo uložené?
const hasProfile = computed(() => profile.allergens.length > 0 || profile.diets.length > 0)

function loadFromProfile() {
  allergens.value = [...profile.allergens]
  diets.value = [...profile.diets]
}

function clearFilters() {
  search.value = ''
  maxTime.value = 60
  allergens.value = []
  diets.value = []
}

const results = computed(() => {
  const q = search.value.trim().toLowerCase()

  return store.recipes.filter(
    (r) =>
      r.time <= maxTime.value &&
      !r.allergens.some((a) => allergens.value.includes(a)) &&
      diets.value.every((d) => r.tags.includes(d)) &&
      (q === '' ||
        r.name.toLowerCase().includes(q) ||
        r.ingredients.some((i) => i.toLowerCase().includes(q))),
  )
})
</script>

<template>
  <h1>Recepty</h1>

  <div class="recipes-layout">
    <aside class="filters-panel">
      <SearchBar v-model="search" placeholder="Názov alebo surovina..." />

      <label class="filter-item filter-time">
        Max. čas: <strong>{{ maxTime }} min</strong>
        <input v-model.number="maxTime" type="range" min="10" max="60" step="5" />
      </label>

      <CheckboxGroup title="Alergie a intolerancie" :options="ALLERGENS" v-model="allergens" />
      <CheckboxGroup title="Diéta" :options="DIETS" v-model="diets" />

      <!-- neskôr: v-if="auth.isLoggedIn && hasProfile" -->
      <button v-if="hasProfile" class="btn btn-primary" @click="loadFromProfile">
        Použiť moje preferencie z profilu
      </button>

      <button class="btn btn-secondary" @click="clearFilters">Zrušiť filtre</button>
    </aside>

    <section class="recipes-results">
      <p class="muted">Nájdených receptov: {{ results.length }}</p>

      <div v-if="results.length" class="grid">
        <RecipeCard v-for="r in results" :key="r.id" :recipe="r" />
      </div>
      <p v-else class="empty">Nenašli sa žiadne recepty. Skús zmeniť filtre.</p>
    </section>
  </div>
</template>