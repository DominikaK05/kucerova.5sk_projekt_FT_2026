<script setup lang="ts">
import { computed } from 'vue'
import { useHistoryStore } from '@/stores/history'
import { useRecipesStore } from '@/stores/recipes'
import RecipeCard from '@/components/RecipeCard.vue'

const history = useHistoryStore()
const recipesStore = useRecipesStore()

// zachová poradie: naposledy otvorený je prvý
const viewed = computed(() =>
  history.recipeIds
    .map((id) => recipesStore.getById(id))
    .filter((r) => r !== undefined),
)
</script>

<template>
  <h1>História</h1>

  <p v-if="viewed.length === 0" class="empty">
    Zatiaľ si si neotvorila žiadny recept.
  </p>

  <template v-else>
    <div class="grid">
      <RecipeCard v-for="r in viewed" :key="r.id" :recipe="r" />
    </div>
    <button class="btn btn-secondary history-clear" @click="history.clear()">Vymazať históriu</button>
  </template>
</template>