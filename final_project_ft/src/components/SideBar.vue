<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'
import { useAuthStore } from '@/stores/auth'
import AppIcon from '@/components/AppIcon.vue'
import UserAvatar from '@/components/UserAvatar.vue'

const favorites = useFavoritesStore()
const auth = useAuthStore()
</script>

<template>
  <aside class="sidebar">
    <RouterLink to="/favorites" class="sidebar-link" title="Obľúbené">
      <AppIcon name="favorite" class="sidebar-icon" />
      <span class="sidebar-label">Obľúbené</span>
      <span v-if="favorites.totalCount" class="sidebar-count">{{ favorites.totalCount }}</span>
    </RouterLink>

    <RouterLink to="/history" class="sidebar-link" title="História">
      <AppIcon name="history" class="sidebar-icon" />
      <span class="sidebar-label">História</span>
    </RouterLink>

    <RouterLink to="/profile" class="sidebar-link sidebar-profile" title="Profil">
      <UserAvatar :src="auth.avatar" size="sm" />
      <span class="sidebar-label">Profil</span>
    </RouterLink>
  </aside>
</template>