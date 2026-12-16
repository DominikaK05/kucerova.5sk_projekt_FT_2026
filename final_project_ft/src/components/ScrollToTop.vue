<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import AppIcon from '@/components/AppIcon.vue'

const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > 500
}

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <Transition name="fade-up">
    <button
      v-if="visible"
      type="button"
      class="scroll-top"
      aria-label="Späť hore"
      title="Späť hore"
      @click="toTop"
    >
      <AppIcon name="arrow_upward" />
    </button>
  </Transition>
</template>