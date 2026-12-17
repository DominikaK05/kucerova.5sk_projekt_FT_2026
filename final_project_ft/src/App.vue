<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import SideBar from '@/components/SideBar.vue'
import AppFooter from '@/components/AppFooter.vue'
import AppLogo from '@/components/AppLogo.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
import ScrollToTop from '@/components/ScrollToTop.vue'
import AppIcon from '@/components/AppIcon.vue'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const menuOpen = ref(false)

// menu sa zatvorí po prechode na inú stránku
watch(
  () => route.fullPath, 
  () => {
    menuOpen.value = false
  },
)

function logout() {
  auth.logout()
  menuOpen.value = false

  // ak je stránka chránená, vrátime sa na úvod
  if (route.meta.requiresAuth) router.push('/')
}
</script>

<template>
  <header class="header">
    <div class="header-inner">
      <button
        class="burger"
        :aria-label="menuOpen ? 'Zavrieť menu' : 'Otvoriť menu'"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <AppIcon :name="menuOpen ? 'close' : 'menu'" />
      </button>

      <RouterLink to="/" class="logo" aria-label="Dietoru, domov">
        <AppLogo />
      </RouterLink>

      <nav class="nav" :class="{ open: menuOpen }">
        <RouterLink to="/">Domov</RouterLink>
        <RouterLink to="/recipes">Recepty</RouterLink>
        <RouterLink to="/pantry">Špajza</RouterLink>
        <RouterLink to="/articles">Blog</RouterLink>

        <RouterLink v-if="!auth.isLoggedIn" to="/login">Prihlásiť sa</RouterLink>
        <button v-else class="nav-logout" @click="logout">Odhlásiť ({{ auth.username }})</button>

        <ThemeToggle />
      </nav>
    </div>
  </header>

  <div class="app-body">
    <SideBar />

    <main class="container">
      <RouterView />
    </main>
  </div>

  <AppFooter />
  <ScrollToTop />
</template>