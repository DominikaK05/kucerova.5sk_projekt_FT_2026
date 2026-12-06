<script setup lang="ts">
defineProps<{
  have: number
  total: number
  missing: string[]
}>()
</script>

<template>
  <div class="match">
    <div class="match-bar">
      <div class="match-fill" :style="{ width: (total ? (have / total) * 100 : 0) + '%' }"></div>
    </div>
    <p class="match-text">Máš {{ have }} z {{ total }} surovín</p>
    <p v-if="missing.length" class="match-missing">Chýba: {{ missing.join(', ') }}</p>
    <p v-else class="match-complete">✅ Máš všetko!</p>
  </div>
</template>