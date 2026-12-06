<script setup lang="ts">
import type { Recipe } from '@/types/recipe'
import FavoriteButton from '@/components/FavoriteButton.vue'

defineProps<{ recipe: Recipe }>()
</script>

<template>
  <div class="card-wrap">
    <RouterLink :to="{ name: 'recipe-detail', params: { id: recipe.id } }" class="card">
      <div class="card-emoji">{{ recipe.emoji }}</div>
      <h3>{{ recipe.name }}</h3>
      <p class="card-desc">{{ recipe.description }}</p>

      <div class="card-meta">⏱ {{ recipe.time }} min</div>

      <div class="badges">
        <span v-for="t in recipe.tags" :key="t" class="badge">{{ t }}</span>
      </div>
          <div class="badges">
        <span v-for="t in recipe.tags" :key="t" class="badge">{{ t }}</span>
      </div>

      <slot />
    </RouterLink>

    <FavoriteButton type="recipe" :id="recipe.id" />
  </div>
</template>