<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import AppIcon from '@/components/AppIcon.vue'

const props = defineProps<{
  src: string
  alt: string
  credit?: string
  placeholder?: string
}>()

const failed = ref(false)

// cesta k fotke v projekte, odkaz na web alebo nahratá fotka
const url = computed(() =>
  /^(https?:|data:)/.test(props.src) ? props.src : `${import.meta.env.BASE_URL}${props.src}`,
)

watch(
  () => props.src,
  () => {
    failed.value = false
  },
)
</script>

<template>
  <div class="app-image">
    <img v-if="!failed" :src="url" :alt="alt" loading="lazy" @error="failed = true" />
    <div v-else class="app-image-placeholder">
      <AppIcon :name="placeholder ?? 'image'" />
    </div>

    <span v-if="credit" class="app-image-credit">{{ credit }}</span>
  </div>
</template>