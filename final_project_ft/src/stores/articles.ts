import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import articlesData from '@/data/articles.json'
import type { Article } from '@/types/article'

export const useArticlesStore = defineStore('articles', () => {
  const articles = ref<Article[]>(articlesData as unknown as Article[])

  // najnovšie články (podľa dátumu)
  const latestArticles = computed(() =>
    [...articles.value].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3),
  )

  function getById(id: number) {
    return articles.value.find((a) => a.id === id)
  }

  return { articles, latestArticles, getById }
})