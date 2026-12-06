<script setup lang="ts">
defineProps<{
  name: string
  filled?: boolean
}>()
</script>

<template>
  <span class="material-symbols-outlined app-icon" :class="{ filled }" aria-hidden="true">
    {{ name }}
  </span>
</template>