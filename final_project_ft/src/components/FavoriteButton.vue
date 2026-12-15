<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useFavoritesStore, type FavoriteType } from '@/stores/favorites'
import { useAuthStore } from '@/stores/auth'
import AppIcon from '@/components/AppIcon.vue'

const props = defineProps<{ type: FavoriteType; id: number }>()

const favorites = useFavoritesStore()
const auth = useAuthStore()
const route = useRoute()

const showHint = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const active = computed(() => favorites.isFavorite(props.type, props.id))

function onClick() {
  if (auth.isLoggedIn) {
    favorites.toggle(props.type, props.id)
    return
  }

  // neprihlásený: ukážeme upozornenie
  if (timer) clearTimeout(timer)
  showHint.value = !showHint.value
  if (showHint.value) {
    timer = setTimeout(() => {
      showHint.value = false
    }, 5000)
  }
}

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <span class="fav-wrap">
    <button
      type="button"
      class="fav-btn"
      :class="{ active }"
      :title="active ? 'Odobrať z obľúbených' : 'Pridať do obľúbených'"
      :aria-label="active ? 'Odobrať z obľúbených' : 'Pridať do obľúbených'"
      @click="onClick"
    >
      <AppIcon name="favorite" :filled="active" />
    </button>

    <div v-if="showHint" class="fav-popover" role="status">
      Obľúbené môžu pridávať len prihlásení používatelia.
      <RouterLink :to="{ name: 'login', query: { redirect: route.fullPath } }">Prihlásiť sa</RouterLink>
    </div>
  </span>
</template>