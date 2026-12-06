<script setup lang="ts">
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
      ✕
    </button>
  </span>
</template>