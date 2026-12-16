<script setup lang="ts">
import { computed } from 'vue'
import type { Recipe } from '@/types/recipe'
import type { HeroSlide } from '@/types/hero'
import type { Fact } from '@/types/fact'
import { CATEGORIES } from '@/data/options'
import factsData from '@/data/facts.json'
import { useRecipesStore } from '@/stores/recipes'
import { useArticlesStore } from '@/stores/articles'
import { useAuthStore } from '@/stores/auth'
import { useHistoryStore } from '@/stores/history'
import { useRecommendations } from '@/composables/useRecommendations'
import RecipeCard from '@/components/RecipeCard.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import FactCarousel from '@/components/FactCarousel.vue'
import HeroSlider from '@/components/HeroSlider.vue'
import AppIcon from '@/components/AppIcon.vue'

const CATEGORY_ICONS: Record<string, string> = {
  raňajky: 'egg_alt',
  polievky: 'soup_kitchen',
  'hlavné jedlá': 'dinner_dining',
  prílohy: 'rice_bowl',
  dezerty: 'cake',
  občerstvenie: 'tapas',
}

const recipesStore = useRecipesStore()
const articlesStore = useArticlesStore()
const auth = useAuthStore()
const history = useHistoryStore()
const { tips, hasPreferences } = useRecommendations()

const facts = factsData as Fact[]

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// 4 najobľúbenejšie recepty
const popular = computed(() =>
  [...recipesStore.recipes].sort((a, b) => b.popularity - a.popularity).slice(0, 4),
)

// naposledy pozreté recepty (z prehliadača)
const recent = computed(() =>
  history.recipeIds
    .map((id) => recipesStore.getById(id))
    .filter((r): r is Recipe => r !== undefined)
    .slice(0, 4),
)

// recept dňa sa mení každý deň
const recipeOfDay = computed(() => {
  const list = recipesStore.recipes
  if (list.length === 0) return undefined
  const day = Math.floor(Date.now() / 86_400_000)
  return list[day % list.length]
})

const slides = computed<HeroSlide[]>(() => {
  const list: HeroSlide[] = [
    {
      id: 'pantry',
      kicker: 'Špajza',
      title: auth.isLoggedIn ? `Ahoj, ${auth.username}! Čo dnes uvaríme?` : 'Čo dnes uvaríme?',
      text: 'Vyber suroviny, ktoré máš doma, a ukážeme ti, čo z nich vieš uvariť.',
      to: { name: 'pantry' },
      button: 'Varíme z toho, čo mám doma',
    },
  ]

  const recipe = recipeOfDay.value
  if (recipe) {
    list.push({
      id: `recipe-${recipe.id}`,
      kicker: 'Recept dňa',
      title: recipe.name,
      text: recipe.description,
      image: `images/recipes/${recipe.id}.jpg`,
      imageAlt: recipe.name,
      to: { name: 'recipe-detail', params: { id: recipe.id } },
      button: 'Zobraziť recept',
    })
  }

  const article = articlesStore.latestArticles[0]
  if (article) {
    list.push({
      id: `article-${article.id}`,
      kicker: 'Z blogu',
      title: article.title,
      text: article.excerpt,
      image: article.cover.src,
      imageAlt: article.cover.alt,
      to: { name: 'article-detail', params: { id: article.id } },
      button: 'Čítať článok',
    })
  }

  return list
})
</script>

<template>
  <HeroSlider :slides="slides" />

  <nav class="quick-links" aria-label="Rýchle odkazy">
    <RouterLink to="/pantry" class="quick-link quick-link-main">
      <AppIcon name="kitchen" />
      Čo mám doma
    </RouterLink>

    <RouterLink
      v-for="c in CATEGORIES"
      :key="c"
      :to="{ name: 'recipes', query: { kategoria: c } }"
      class="quick-link"
    >
      <AppIcon :name="CATEGORY_ICONS[c] ?? 'restaurant_menu'" />
      {{ capitalize(c) }}
    </RouterLink>
  </nav>

  <div class="home-section-head">
    <h2>Najobľúbenejšie recepty</h2>
    <RouterLink to="/recipes">Všetky recepty →</RouterLink>
  </div>
  <div class="grid grid-4">
    <RecipeCard v-for="r in popular" :key="r.id" :recipe="r" />
  </div>

  <template v-if="auth.isLoggedIn">
    <div class="home-section-head">
      <h2>Tipy pre teba</h2>
      <RouterLink to="/profile">Upraviť preferencie →</RouterLink>
    </div>
    <p v-if="!hasPreferences" class="muted home-section-sub">
      Nastav si <RouterLink to="/profile">preferencie v profile</RouterLink> a tipy sa ti prispôsobia.
    </p>
    <p v-else class="muted home-section-sub">
      Podľa tvojich preferencií a toho, čo sa ti páči.
    </p>
    <div class="grid grid-4">
      <RecipeCard v-for="r in tips" :key="r.id" :recipe="r" />
    </div>
  </template>

  <section v-else class="home-cta">
    <AppIcon name="person_add" class="home-cta-icon" />
    <div>
      <h2>Vytvor si účet</h2>
      <p class="muted">
        Ukladaj si obľúbené recepty, komentuj, hodnoť a získaj tipy podľa svojich preferencií.
      </p>
    </div>
    <RouterLink to="/login" class="btn btn-primary">Prihlásiť / Registrovať sa</RouterLink>
  </section>

  <FactCarousel :facts="facts" />

  <template v-if="recent.length">
    <div class="home-section-head">
      <h2>Naposledy pozreté</h2>
      <RouterLink to="/history">Celá história →</RouterLink>
    </div>
    <div class="grid grid-4">
      <RecipeCard v-for="r in recent" :key="r.id" :recipe="r" />
    </div>
  </template>

  <div class="home-section-head">
    <h2>Z nášho blogu</h2>
    <RouterLink to="/articles">Všetky články →</RouterLink>
  </div>
  <div class="article-list">
    <ArticleCard v-for="a in articlesStore.latestArticles" :key="a.id" :article="a" />
  </div>
</template>