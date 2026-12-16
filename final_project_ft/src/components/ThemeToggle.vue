<script setup lang="ts">
import { useThemeStore } from '@/stores/theme'
import AppIcon from '@/components/AppIcon.vue'

const theme = useThemeStore()
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    :title="theme.isDark ? 'Prepnúť na svetlý režim' : 'Prepnúť na tmavý režim'"
    :aria-label="theme.isDark ? 'Prepnúť na svetlý režim' : 'Prepnúť na tmavý režim'"
    @click="theme.toggle()"
  >
    <AppIcon :name="theme.isDark ? 'light_mode' : 'dark_mode'" />
    <span class="theme-toggle-label">{{ theme.isDark ? 'Svetlý režim' : 'Tmavý režim' }}</span>
  </button>
</template>