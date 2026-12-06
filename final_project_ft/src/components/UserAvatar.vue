<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'

defineProps<{
  src?: string | null
  size?: 'sm' | 'md' | 'lg' | 'xl'
}>()
</script>

<template>
  <span class="avatar" :class="`avatar-${size ?? 'md'}`">
    <img v-if="src" :src="src" alt="Profilová fotka" />
    <AppIcon v-else name="person" filled />
  </span>
</template>