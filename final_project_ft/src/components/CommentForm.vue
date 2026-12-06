<script setup lang="ts">
import { ref, computed } from 'vue'
import StarRating from '@/components/StarRating.vue'

const emit = defineEmits<{
  submit: [payload: { text: string; rating: number }]
}>()

const text = ref('')
const rating = ref(0)

const canSend = computed(() => rating.value > 0 && text.value.trim() !== '')

function send() {
  if (!canSend.value) return

  emit('submit', { text: text.value.trim(), rating: rating.value })
  text.value = ''
  rating.value = 0
}
</script>

<template>
  <div class="comment-form">
    <div class="comment-form-rating">
      <span>Tvoje hodnotenie:</span>
      <StarRating v-model="rating" />
    </div>

    <textarea v-model="text" rows="3" placeholder="Napíš komentár..."></textarea>

    <button class="btn btn-primary" :disabled="!canSend" @click="send">Odoslať</button>
  </div>
</template>