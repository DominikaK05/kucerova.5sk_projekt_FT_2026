<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import AppIcon from '@/components/AppIcon.vue'

const props = defineProps<{
  recipeId: number
  alt: string
}>()

const failed = ref(false)

// BASE_URL zabezpečí správnu cestu aj na GitHub Pages
const src = computed(() => `${import.meta.env.BASE_URL}images/recipes/${props.recipeId}.jpg`)

watch(
  () => props.recipeId,
  () => {
    failed.value = false
  },
)
</script>

<template>
  <div class="recipe-image">
    <img v-if="!failed" :src="src" :alt="alt" loading="lazy" @error="failed = true" />
    <div v-else class="recipe-image-placeholder">
      <AppIcon name="restaurant" />
    </div>
  </div>
</template>