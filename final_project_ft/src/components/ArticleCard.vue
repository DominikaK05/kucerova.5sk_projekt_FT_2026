<script setup lang="ts">
import type { Article } from '@/types/article'
import FavoriteButton from '@/components/FavoriteButton.vue'

defineProps<{ article: Article }>()
</script>

<template>
  <div class="article-card-wrap">
    <RouterLink :to="{ name: 'article-detail', params: { id: article.id } }" class="article-card">
      <div class="article-card-emoji">{{ article.emoji }}</div>

      <div class="article-card-body">
        <span class="badge">{{ article.category }}</span>
        <h3>{{ article.title }}</h3>
        <p class="article-card-excerpt">{{ article.excerpt }}</p>
        <div class="article-card-meta">
          Autor: {{ article.author }} · 📖 {{ article.readTime }} min čítania · {{ article.date }}
        </div>
      </div>
    </RouterLink>

    <FavoriteButton type="article" :id="article.id" />
  </div>
</template>