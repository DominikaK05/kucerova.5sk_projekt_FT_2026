<script setup lang="ts">
import { computed } from 'vue'
import { useThemeStore } from '@/stores/theme'

const theme = useThemeStore()

const src = computed(() => {
  const file = theme.isDark ? 'dietoru_logo_color_inverse' : 'dietoru_logo'
  return `${import.meta.env.BASE_URL}images/logos/${file}.svg`
})
</script>

<template>
  <img :src="src" alt="Dietoru" class="app-logo" />
</template>