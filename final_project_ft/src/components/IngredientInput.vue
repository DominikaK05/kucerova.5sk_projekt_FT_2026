<script setup lang="ts">
import { ref, computed } from 'vue'
import IngredientChip from '@/components/IngredientChip.vue'
import AppIcon from '@/components/AppIcon.vue'

const props = defineProps<{
  selected: string[]
  suggestions: string[]
}>()

const emit = defineEmits<{
  add: [name: string]
  remove: [name: string]
}>()

const query = ref('')
const focused = ref(false)

const normalized = computed(() => query.value.trim().toLowerCase())

// návrhy z receptov, ktoré ešte nie sú vybrané
const matches = computed(() => {
  if (normalized.value === '') return []
  return props.suggestions
    .filter((s) => !props.selected.includes(s) && s.includes(normalized.value))
    .slice(0, 6)
})

// ak surovina nie je v zozname, ponúkneme jej pridanie
const canAddCustom = computed(
  () =>
    normalized.value !== '' &&
    !props.selected.includes(normalized.value) &&
    !props.suggestions.includes(normalized.value),
)

function choose(name: string) {
  emit('add', name)
  query.value = ''
}

function onEnter() {
  if (matches.value.length > 0) {
    choose(matches.value[0] as string)
  } else if (canAddCustom.value) {
    choose(normalized.value)
  }
}

// Backspace v prázdnom poli odstráni poslednú surovinu
function onBackspace() {
  if (query.value === '' && props.selected.length > 0) {
    emit('remove', props.selected[props.selected.length - 1] as string)
  }
}
</script>

<template>
  <div class="ingredient-input" :class="{ focused }">
    <AppIcon name="search" class="ingredient-input-icon" />

    <IngredientChip
      v-for="s in selected"
      :key="s"
      :label="s"
      @remove="emit('remove', $event)"
    />

    <input
      v-model="query"
      type="text"
      class="ingredient-input-field"
      placeholder="Pridaj surovinu (napr. cesnak)..."
      @focus="focused = true"
      @blur="focused = false"
      @keydown.enter.prevent="onEnter"
      @keydown.backspace="onBackspace"
    />

    <ul v-if="focused && (matches.length > 0 || canAddCustom)" class="ingredient-dropdown">
      <li v-for="m in matches" :key="m" @mousedown.prevent="choose(m)">{{ m }}</li>
      <li v-if="canAddCustom" class="ingredient-add" @mousedown.prevent="choose(normalized)">
        <AppIcon name="add" class="inline-icon" />
        Pridať „{{ normalized }}“
      </li>
    </ul>
  </div>
</template>