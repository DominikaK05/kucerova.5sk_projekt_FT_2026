<script setup lang="ts">
import { ref, computed } from 'vue'
import { useArticlesStore } from '@/stores/articles'
import ArticleCard from '@/components/ArticleCard.vue'
import SearchBar from '@/components/SearchBar.vue'

const store = useArticlesStore()
const search = ref('')

const results = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (q === '') return store.articles

  return store.articles.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q),
  )
})
</script>

<template>
  <h1>Blog</h1>
  <p class="muted">Tipy, inšpirácia a rady k varenému životu.</p>

  <div class="article-search">
    <SearchBar v-model="search" placeholder="Hľadaj podľa názvu, kategórie alebo autora..." />
  </div>

  <div v-if="results.length" class="article-list">
    <ArticleCard v-for="a in results" :key="a.id" :article="a" />
  </div>
  <p v-else class="empty">Nenašli sa žiadne články. Skús iné slovo.</p>
</template>