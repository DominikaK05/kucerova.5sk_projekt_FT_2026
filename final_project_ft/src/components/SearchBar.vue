<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'

defineProps<{ placeholder?: string }>()

const model = defineModel<string>({ default: '' })
</script>

<template>
  <div class="search-field">
    <AppIcon name="search" class="search-field-icon" />

    <input
      v-model="model"
      type="search"
      class="search-field-input"
      :placeholder="placeholder ?? 'Hľadať...'"
    />

    <button
      v-if="model"
      type="button"
      class="search-field-clear"
      aria-label="Vymazať hľadanie"
      @click="model = ''"
    >
      <AppIcon name="close" />
    </button>
  </div>
</template>