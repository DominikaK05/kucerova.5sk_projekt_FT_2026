<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePantryStore } from '@/stores/pantry'
import { useRecipesStore } from '@/stores/recipes'
import { useProfileStore } from '@/stores/profile'
import { ALLERGENS, DIETS, NUTRITION } from '@/data/options'
import IngredientInput from '@/components/IngredientInput.vue'
import RecipeCard from '@/components/RecipeCard.vue'
import MatchIndicator from '@/components/MatchIndicator.vue'
import CheckboxGroup from '@/components/CheckboxGroup.vue'
import AppIcon from '@/components/AppIcon.vue'

type SortKey = 'match' | 'missing' | 'time' | 'popularity'

const pantry = usePantryStore()
const recipesStore = useRecipesStore()
const profile = useProfileStore()

const showFilters = ref(false)
const maxTime = ref(60)
const allergens = ref<string[]>([])
const diets = ref<string[]>([])
const nutrition = ref<string[]>([])
const sortBy = ref<SortKey>('match')

const activeFilters = computed(
  () =>
    (maxTime.value < 60 ? 1 : 0) +
    allergens.value.length +
    diets.value.length +
    nutrition.value.length,
)

const hasProfile = computed(() => profile.allergens.length > 0 || profile.diets.length > 0)

function loadFromProfile() {
  allergens.value = [...profile.allergens]
  diets.value = [...profile.diets]
}

function resetFilters() {
  maxTime.value = 60
  allergens.value = []
  diets.value = []
  nutrition.value = []
}

// recepty po filtrovaní, s vypočítanou zhodou so špajzou
const matched = computed(() =>
  recipesStore.recipes
    .filter(
      (r) =>
        r.time <= maxTime.value &&
        !r.allergens.some((a) => allergens.value.includes(a)) &&
        [...diets.value, ...nutrition.value].every((t) => r.tags.includes(t)),
    )
    .map((r) => {
      const have = r.ingredients.filter((i) => pantry.items.includes(i))
      const missing = r.ingredients.filter((i) => !pantry.items.includes(i))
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

  <div class="pantry-toolbar">
    <button class="btn btn-secondary btn-icon" @click="showFilters = !showFilters">
      <AppIcon name="tune" />
      Filtrovať
      <span v-if="activeFilters" class="filter-count">{{ activeFilters }}</span>
      <AppIcon :name="showFilters ? 'expand_less' : 'expand_more'" />
    </button>

    <label class="pantry-sort">
      <AppIcon name="swap_vert" />
      Zoradiť:
      <select v-model="sortBy">
        <option value="match">Najlepšia zhoda</option>
        <option value="missing">Najmenej chýbajúcich surovín</option>
        <option value="time">Najkratší čas</option>
        <option value="popularity">Najobľúbenejšie</option>
      </select>
    </label>
  </div>

  <section v-if="showFilters" class="pantry-filters">
    <label class="filter-item filter-time">
      Max. čas prípravy: <strong>{{ maxTime }} min</strong>
      <input v-model.number="maxTime" type="range" min="10" max="60" step="5" />
    </label>

    <div class="pantry-filter-groups">
      <CheckboxGroup title="Alergie a intolerancie" :options="ALLERGENS" v-model="allergens" />
      <CheckboxGroup title="Diéta" :options="DIETS" v-model="diets" />
      <CheckboxGroup title="Výživa" :options="NUTRITION" v-model="nutrition" />
    </div>

    <p class="muted pantry-note">
      Filtre sú len orientačné a nenahrádzajú radu lekára ani dietológa.
    </p>

    <div class="pantry-filter-actions">
      <button v-if="hasProfile" class="btn btn-primary" @click="loadFromProfile">
        Použiť moje preferencie z profilu
      </button>
      <button class="btn btn-secondary" @click="resetFilters">Zrušiť filtre</button>
    </div>
  </section>

  <p v-if="pantry.items.length === 0" class="empty">
    Zatiaľ si nepridala žiadnu surovinu. Začni písať do políčka vyššie.
  </p>

  <template v-else>
    <p class="muted">Nájdených receptov: {{ results.length }}</p>

    <div v-if="results.length" class="grid">
      <RecipeCard v-for="m in results" :key="m.recipe.id" :recipe="m.recipe">
        <MatchIndicator :have="m.have" :total="m.total" :missing="m.missing" />
      </RecipeCard>
    </div>
    <p v-else class="empty">Z týchto surovín sa zatiaľ nič nenašlo. Skús pridať ďalšie alebo zrušiť filtre.</p>
  </template>
</template>