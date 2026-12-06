<script setup lang="ts">
import { computed } from 'vue'
import { useArticlesStore } from '@/stores/articles'
import FavoriteButton from '@/components/FavoriteButton.vue'
import CommentSection from '@/components/CommentSection.vue'

const props = defineProps<{ id: string }>()
const store = useArticlesStore()
const article = computed(() => store.getById(Number(props.id)))
</script>

<template>
  <article v-if="article" class="article-detail">
    <div class="detail-top">
      <RouterLink to="/articles" class="back">← Späť na články</RouterLink>
      <FavoriteButton type="article" :id="article.id" />
    </div>

    <div class="article-header">
      <span class="detail-emoji">{{ article.emoji }}</span>
      <span class="badge article-category">{{ article.category }}</span>
      <h1>{{ article.title }}</h1>
      <p class="muted">
        Autor: {{ article.author }} · 📖 {{ article.readTime }} min čítania · {{ article.date }}
      </p>
    </div>

    <p v-for="(p, index) in article.content" :key="index" class="article-paragraph">
      {{ p }}
    </p>

    <CommentSection type="article" :id="article.id" />
  </article>

  <p v-else>Článok sa nenašiel.</p>
</template>