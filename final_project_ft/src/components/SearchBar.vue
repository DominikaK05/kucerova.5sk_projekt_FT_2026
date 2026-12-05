<script setup lang="ts">
defineProps<{ placeholder?: string }>()

const model = defineModel<string>({ default: '' })
</script>

<template>
  <input
    v-model="model"
    type="search"
    class="search-bar"
    :placeholder="placeholder ?? 'Hľadať...'"
  />
</template>