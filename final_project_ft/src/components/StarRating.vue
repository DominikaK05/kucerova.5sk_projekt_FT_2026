<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'

const props = defineProps<{
  readonly?: boolean
}>()

// v-model: číslo 0 až 5
const model = defineModel<number>({ default: 0 })

const hover = ref(0)

function setHover(n: number) {
  if (!props.readonly) hover.value = n
}

function select(n: number) {
  if (!props.readonly) model.value = n
}
</script>

<template>
  <div class="stars" :class="{ 'stars-readonly': readonly }" @mouseleave="hover = 0">
    <button
      v-for="n in 5"
      :key="n"
      type="button"
      class="star"
      :class="{ on: n <= (hover || model) }"
      :disabled="readonly"
      :aria-label="`${n} z 5`"
      @mouseenter="setHover(n)"
      @click="select(n)"
    >
      <AppIcon name="star" :filled="n <= (hover || model)" />
    </button>
  </div>
</template>