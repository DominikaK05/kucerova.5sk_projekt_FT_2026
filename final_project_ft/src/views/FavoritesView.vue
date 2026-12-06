<script setup lang="ts">
import { computed } from 'vue'
import { useFavoritesStore } from '@/stores/favorites'
import { useRecipesStore } from '@/stores/recipes'
import { useArticlesStore } from '@/stores/articles'
import RecipeCard from '@/components/RecipeCard.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import AppIcon from '@/components/AppIcon.vue'

const favorites = useFavoritesStore()
const recipesStore = useRecipesStore()
const articlesStore = useArticlesStore()

const favoriteRecipes = computed(() =>
  recipesStore.recipes.filter((r) => favorites.recipeIds.includes(r.id)),
)
const favoriteArticles = computed(() =>
  articlesStore.articles.filter((a) => favorites.articleIds.includes(a.id)),
)
</script>

<template>
  <h1>Obľúbené</h1>

  <p v-if="favorites.totalCount === 0" class="empty">
    Zatiaľ nemáš nič uložené. Klikni na
    <AppIcon name="favorite" class="inline-icon" />
    pri recepte alebo článku.
  </p>

  <template v-else>
    <section v-if="favoriteRecipes.length">
      <h2>Recepty</h2>
      <div class="grid">
        <RecipeCard v-for="r in favoriteRecipes" :key="r.id" :recipe="r" />
      </div>
    </section>

    <section v-if="favoriteArticles.length" class="favorites-section">
      <h2>Články</h2>
      <div class="article-list">
        <ArticleCard v-for="a in favoriteArticles" :key="a.id" :article="a" />
      </div>
    </section>
  </template>
</template>