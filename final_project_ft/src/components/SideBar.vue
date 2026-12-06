<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'

const favorites = useFavoritesStore()
</script>

<template>
  <aside class="sidebar">
    <RouterLink to="/favorites" class="sidebar-link" title="Obľúbené">
      <span class="sidebar-icon">❤️</span>
      <span class="sidebar-label">Obľúbené</span>
      <span v-if="favorites.totalCount" class="sidebar-count">{{ favorites.totalCount }}</span>
    </RouterLink>

    <RouterLink to="/history" class="sidebar-link" title="História">
      <span class="sidebar-icon">🕘</span>
      <span class="sidebar-label">História</span>
    </RouterLink>

    <RouterLink to="/profile" class="sidebar-link sidebar-profile" title="Profil">
      <span class="sidebar-icon">👤</span>
      <span class="sidebar-label">Profil</span>
    </RouterLink>
  </aside>
</template>