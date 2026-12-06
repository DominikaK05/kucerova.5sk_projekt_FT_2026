<script setup lang="ts">
import type { Comment } from '@/stores/comments'
import AppIcon from '@/components/AppIcon.vue'
import StarRating from '@/components/StarRating.vue'
import UserAvatar from '@/components/UserAvatar.vue'

defineProps<{
  comment: Comment
  canDelete: boolean
}>()

const emit = defineEmits<{
  delete: [id: number]
}>()
</script>

<template>
  <div class="comment">
    <UserAvatar :src="comment.avatar" size="md" />

    <div class="comment-body">
      <div class="comment-head">
        <span class="comment-author">{{ comment.author }}</span>
        <span class="comment-date">{{ comment.date }}</span>
      </div>

      <StarRating v-if="comment.rating" :model-value="comment.rating" readonly />

      <p class="comment-text">{{ comment.text }}</p>
    </div>

    <button
      v-if="canDelete"
      class="comment-delete"
      title="Zmazať komentár"
      aria-label="Zmazať komentár"
      @click="emit('delete', comment.id)"
    >
      <AppIcon name="delete" />
    </button>
  </div>
</template>