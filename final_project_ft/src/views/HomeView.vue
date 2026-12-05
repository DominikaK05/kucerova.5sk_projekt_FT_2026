<script setup lang="ts">
import { useRecipesStore } from '@/stores/recipes'
import RecipeCard from '@/components/RecipeCard.vue'

const store = useRecipesStore()
</script>

<template>
  <section class="hero">
    <h1>Čo dnes uvaríme?</h1>
    <p>Recepty podľa tvojich obmedzení a toho, čo máš doma.</p>
  </section>

  <h2>Top recepty dnes</h2>
  <div class="grid">
    <RecipeCard v-for="r in store.topRecipes" :key="r.id" :recipe="r" />
  </div>
</template>