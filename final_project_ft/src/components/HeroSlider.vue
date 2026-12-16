<script setup lang="ts">
import { computed } from 'vue'
import type { HeroSlide } from '@/types/hero'
import { useAutoRotate } from '@/composables/useAutoRotate'
import AppImage from '@/components/AppImage.vue'

const props = defineProps<{ slides: HeroSlide[] }>()

const { index, paused, goTo } = useAutoRotate(() => props.slides.length)

const current = computed(() => props.slides[index.value] ?? props.slides[0])
</script>

<template>
  <section
    v-if="current"
    class="hero-slider"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
  >
    <Transition name="fact-fade" mode="out-in">
      <div :key="current.id" class="hero-slide" :class="{ 'has-image': current.image }">
        <AppImage
          v-if="current.image"
          :src="current.image"
          :alt="current.imageAlt ?? ''"
          placeholder="restaurant"
        />

        <div class="hero-slide-content">
          <span v-if="current.kicker" class="hero-kicker">{{ current.kicker }}</span>
          <h1>{{ current.title }}</h1>
          <p>{{ current.text }}</p>
          <RouterLink :to="current.to" class="btn btn-primary">{{ current.button }}</RouterLink>
        </div>
      </div>
    </Transition>

    <div class="hero-dots">
      <button
        v-for="i in slides.length"
        :key="i"
        class="hero-dot"
        :class="{ active: i - 1 === index }"
        :aria-label="`Zobraziť ${i}`"
        @click="goTo(i - 1)"
      ></button>
    </div>
  </section>
</template>