<script setup lang="ts">
import { computed, watch } from 'vue'
import { useArticlesStore } from '@/stores/articles'
import { useHistoryStore } from '@/stores/history'
import FavoriteButton from '@/components/FavoriteButton.vue'
import CommentSection from '@/components/CommentSection.vue'
import AppImage from '@/components/AppImage.vue'
import AppIcon from '@/components/AppIcon.vue'

const props = defineProps<{ id: string }>()
const store = useArticlesStore()
const history = useHistoryStore()

const article = computed(() => store.getById(Number(props.id)))

// zapíše článok do histórie pri otvorení
watch(
  () => props.id,
  (id) => history.addArticle(Number(id)),
  { immediate: true },
)
</script>

<template>
  <article v-if="article" class="article-detail">
    <div class="detail-top">
      <RouterLink to="/articles" class="back">← Späť na články</RouterLink>
      <FavoriteButton type="article" :id="article.id" />
    </div>

    <AppImage
      :src="article.cover.src"
      :alt="article.cover.alt"
      :credit="article.cover.source ? `Zdroj: ${article.cover.source}` : undefined"
      class="article-cover"
    />

    <div class="article-header">
      <span class="badge">{{ article.category }}</span>
      <h1>{{ article.title }}</h1>

      <div class="muted article-meta">
        <span><AppIcon name="person" class="inline-icon" /> {{ article.author }}</span>
        <span><AppIcon name="menu_book" class="inline-icon" /> {{ article.readTime }} min čítania</span>
        <span><AppIcon name="calendar_today" class="inline-icon" /> {{ article.date }}</span>
      </div>
    </div>

    <template v-for="(block, index) in article.content" :key="index">
      <p v-if="block.type === 'text'" class="article-paragraph">{{ block.text }}</p>

      <figure v-else class="article-figure">
        <AppImage
          :src="block.src"
          :alt="block.alt"
          :credit="block.source ? `Zdroj: ${block.source}` : undefined"
        />
        <figcaption v-if="block.caption">{{ block.caption }}</figcaption>
      </figure>
    </template>

    <CommentSection type="article" :id="article.id" />
  </article>

  <p v-else>Článok sa nenašiel.</p>
</template>