<script setup lang="ts">
import { computed } from 'vue'
import { useFavoritesStore, type FavoriteType } from '@/stores/favorites'
import AppIcon from '@/components/AppIcon.vue'

const props = defineProps<{ type: FavoriteType; id: number }>()

const favorites = useFavoritesStore()
const active = computed(() => favorites.isFavorite(props.type, props.id))
</script>

<template>
  <button
    type="button"
    class="fav-btn"
    :class="{ active }"
    :title="active ? 'Odobrať z obľúbených' : 'Pridať do obľúbených'"
    :aria-label="active ? 'Odobrať z obľúbených' : 'Pridať do obľúbených'"
    @click="favorites.toggle(type, id)"
  >
    <AppIcon name="favorite" :filled="active" />
  </button>
</template>