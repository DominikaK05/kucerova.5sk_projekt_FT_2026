<script setup lang="ts">
import { useRecipesStore } from '@/stores/recipes'
import { useArticlesStore } from '@/stores/articles'
import RecipeCard from '@/components/RecipeCard.vue'
import ArticleCard from '@/components/ArticleCard.vue'

const recipesStore = useRecipesStore()
const articlesStore = useArticlesStore()
</script>

<template>
  <section class="hero">
    <h1>Čo dnes uvaríme?</h1>
    <p>Recepty podľa tvojich obmedzení a toho, čo máš doma.</p>
  </section>

  <h2>Top recepty dnes</h2>
  <div class="grid">
    <RecipeCard v-for="r in recipesStore.topRecipes" :key="r.id" :recipe="r" />
  </div>

  <div class="home-section-head">
    <h2>Z nášho blogu</h2>
    <RouterLink to="/articles">Všetky články →</RouterLink>
  </div>
  <div class="article-list">
    <ArticleCard v-for="a in articlesStore.latestArticles" :key="a.id" :article="a" />
  </div>
</template>