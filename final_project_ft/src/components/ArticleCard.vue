<script setup lang="ts">
import type { Article } from '@/types/article'
import FavoriteButton from '@/components/FavoriteButton.vue'
import AppImage from '@/components/AppImage.vue'
import AppIcon from '@/components/AppIcon.vue'

defineProps<{ article: Article }>()
</script>

<template>
  <div class="article-card-wrap">
    <RouterLink :to="{ name: 'article-detail', params: { id: article.id } }" class="article-card">
      <AppImage :src="article.cover.src" :alt="article.cover.alt" class="article-card-image" />

      <div class="article-card-body">
        <span class="badge">{{ article.category }}</span>
        <h3>{{ article.title }}</h3>
        <p class="article-card-excerpt">{{ article.excerpt }}</p>

        <div class="article-card-meta">
          <span><AppIcon name="person" class="inline-icon" /> {{ article.author }}</span>
          <span><AppIcon name="menu_book" class="inline-icon" /> {{ article.readTime }} min čítania</span>
          <span><AppIcon name="calendar_today" class="inline-icon" /> {{ article.date }}</span>
        </div>
      </div>
    </RouterLink>

    <FavoriteButton type="article" :id="article.id" />
  </div>
</template>