<script setup lang="ts">
import { computed } from 'vue'
import type { Recipe } from '@/types/recipe'
import FavoriteButton from '@/components/FavoriteButton.vue'
import RecipeImage from '@/components/RecipeImage.vue'
import AppIcon from '@/components/AppIcon.vue'

const props = defineProps<{ recipe: Recipe }>()

// na karte ukazujeme len tieto dva alergény, ostatné až v detaile
const CARD_ALLERGENS = ['lepok', 'laktóza']

const cardAllergens = computed(() =>
  (props.recipe.allergens ?? []).filter((a) => CARD_ALLERGENS.includes(a)),
)
</script>

<template>
  <div class="card-wrap">
    <RouterLink :to="{ name: 'recipe-detail', params: { id: recipe.id } }" class="card">
      <RecipeImage :recipe-id="recipe.id" :alt="recipe.name" />

      <div class="card-content">
        <h3>{{ recipe.name }}</h3>

        <div class="card-meta">
          <AppIcon name="schedule" class="inline-icon" />
          {{ recipe.time }} min
        </div>

        <div v-if="cardAllergens.length" class="badges">
          <span v-for="a in cardAllergens" :key="a" class="badge warn">{{ a }}</span>
        </div>

        <slot />
      </div>
    </RouterLink>

    <FavoriteButton type="recipe" :id="recipe.id" />
  </div>
</template>