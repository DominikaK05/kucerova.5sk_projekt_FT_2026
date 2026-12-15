<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'

defineProps<{
  options: { value: string; label: string }[]
}>()

const model = defineModel<string>({ required: true })
</script>

<template>
  <label class="sort-select">
    <AppIcon name="swap_vert" />
    <span>Zoradiť:</span>
    <select v-model="model">
      <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
  </label>
</template>