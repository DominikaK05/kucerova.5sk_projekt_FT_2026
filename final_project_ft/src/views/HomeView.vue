<script setup lang="ts">
import { useRecipesStore } from '@/stores/recipes'
import { useArticlesStore } from '@/stores/articles'
import { useAuthStore } from '@/stores/auth'
import factsData from '@/data/facts.json'
import type { Fact } from '@/types/fact'
import RecipeCard from '@/components/RecipeCard.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import FactCarousel from '@/components/FactCarousel.vue'

const recipesStore = useRecipesStore()
const articlesStore = useArticlesStore()
const auth = useAuthStore()

const facts = factsData as Fact[]
</script>

<template>
  <section class="hero">
    <h1 v-if="auth.isLoggedIn">Ahoj, {{ auth.username }}! Čo dnes uvaríme?</h1>
    <h1 v-else>Čo dnes uvaríme?</h1>
    <p>Recepty podľa tvojich obmedzení a toho, čo máš doma.</p>
  </section>

  <h2>Top recepty dnes</h2>
  <div class="grid">
    <RecipeCard v-for="r in recipesStore.topRecipes" :key="r.id" :recipe="r" />
  </div>

  <FactCarousel :facts="facts" />

  <div class="home-section-head">
    <h2>Z nášho blogu</h2>
    <RouterLink to="/articles">Všetky články →</RouterLink>
  </div>
  <div class="article-list">
    <ArticleCard v-for="a in articlesStore.latestArticles" :key="a.id" :article="a" />
  </div>
</template>