<script setup lang="ts">
import { computed } from 'vue'
import type { Recipe } from '@/types/recipe'
import type { Article } from '@/types/article'
import { useHistoryStore } from '@/stores/history'
import { useRecipesStore } from '@/stores/recipes'
import { useArticlesStore } from '@/stores/articles'
import RecipeCard from '@/components/RecipeCard.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import AppIcon from '@/components/AppIcon.vue'

const history = useHistoryStore()
const recipesStore = useRecipesStore()
const articlesStore = useArticlesStore()

// zachová poradie: naposledy otvorené je prvé
const viewedRecipes = computed(() =>
  history.recipeIds
    .map((id) => recipesStore.getById(id))
    .filter((r): r is Recipe => r !== undefined),
)

const viewedArticles = computed(() =>
  history.articleIds
    .map((id) => articlesStore.getById(id))
    .filter((a): a is Article => a !== undefined),
)
</script>

<template>
  <h1>História</h1>
  <p class="muted">História sa ukladá v tomto prehliadači.</p>

  <p v-if="viewedRecipes.length === 0 && viewedArticles.length === 0" class="empty">
    Zatiaľ si si neotvorila žiadny recept ani článok.
  </p>

  <template v-else>
    <section v-if="viewedRecipes.length" class="history-section">
      <h2>Naposledy pozreté recepty</h2>
      <div class="grid">
        <RecipeCard v-for="r in viewedRecipes" :key="r.id" :recipe="r" />
      </div>
    </section>

    <section v-if="viewedArticles.length" class="history-section">
      <h2>Naposledy pozreté články</h2>
      <div class="article-list">
        <ArticleCard v-for="a in viewedArticles" :key="a.id" :article="a" />
      </div>
    </section>

    <button class="btn btn-secondary btn-icon history-clear" @click="history.clear()">
      <AppIcon name="delete_sweep" />
      Vymazať históriu
    </button>
  </template>
</template>