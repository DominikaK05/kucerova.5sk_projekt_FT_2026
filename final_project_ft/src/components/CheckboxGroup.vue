<script setup lang="ts">
defineProps<{ title?: string; options: string[] }>()

const model = defineModel<string[]>({ required: true })
</script>

<template>
  <fieldset class="checkbox-group">
    <legend v-if="title">{{ title }}</legend>
    <label v-for="o in options" :key="o" class="checkbox-item">
      <input type="checkbox" :value="o" v-model="model" />
      <span>{{ o }}</span>
    </label>
  </fieldset>
</template>