<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'

defineProps<{ label: string }>()

const emit = defineEmits<{
  remove: [label: string]
}>()
</script>

<template>
  <span class="chip">
    {{ label }}
    <button
      type="button"
      class="chip-remove"
      :aria-label="`Odstrániť ${label}`"
      @click="emit('remove', label)"
    >
      <AppIcon name="close" />
    </button>
  </span>
</template>