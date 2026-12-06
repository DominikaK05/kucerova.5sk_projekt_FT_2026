<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCommentsStore, type CommentTarget } from '@/stores/comments'
import CommentForm from '@/components/CommentForm.vue'
import CommentItem from '@/components/CommentItem.vue'
import StarRating from '@/components/StarRating.vue'

const props = defineProps<{
  type: CommentTarget
  id: number
}>()

const auth = useAuthStore()
const comments = useCommentsStore()
const route = useRoute()

const list = computed(() => comments.forTarget(props.type, props.id))

// priemer z komentárov, ktoré majú hodnotenie
const rated = computed(() => list.value.filter((c) => c.rating))
const average = computed(() => {
  if (rated.value.length === 0) return 0
  const sum = rated.value.reduce((acc, c) => acc + (c.rating ?? 0), 0)
  return sum / rated.value.length
})

function addComment(payload: { text: string; rating: number }) {
  if (auth.username) {
    comments.add(props.type, props.id, auth.username, payload.text, payload.rating, auth.avatar)
  }
}
</script>

<template>
  <section class="comments">
    <div class="comments-head">
      <h2>Komentáre ({{ list.length }})</h2>

      <div v-if="rated.length" class="comments-average">
        <StarRating :model-value="Math.round(average)" readonly />
        <span>{{ average.toFixed(1) }} / 5 · hodnotení: {{ rated.length }}</span>
      </div>
    </div>

    <CommentForm v-if="auth.isLoggedIn" @submit="addComment" />

    <p v-else class="comments-login">
      Komentovať a hodnotiť môžu len prihlásení používatelia.
      <RouterLink :to="{ name: 'login', query: { redirect: route.fullPath } }">
        Prihlásiť sa
      </RouterLink>
    </p>

    <div v-if="list.length" class="comment-list">
      <CommentItem
        v-for="c in list"
        :key="c.id"
        :comment="c"
        :can-delete="c.author === auth.username"
        @delete="comments.remove($event)"
      />
    </div>
    <p v-else class="muted">Zatiaľ tu nie je žiadny komentár. Buď prvý!</p>
  </section>
</template>