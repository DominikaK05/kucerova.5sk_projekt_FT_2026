<script setup lang="ts">
import AppImage from '@/components/AppImage.vue'

defineProps<{
  recipeId: number
  alt: string
}>()
</script>

<template>
  <AppImage
    :src="`images/recipes/${recipeId}.jpg`"
    :alt="alt"
    credit="Ilustračné foto"
    placeholder="restaurant"
  />
</template>