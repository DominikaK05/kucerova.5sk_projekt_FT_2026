<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import SideBar from '@/components/SideBar.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
</script>

<template>
  <header class="header">
    <div class="header-inner">
      <RouterLink to="/" class="logo">LOGO</RouterLink>
      <nav class="nav">
        <RouterLink to="/">Domov</RouterLink>
        <RouterLink to="/recipes">Recepty</RouterLink>
        <RouterLink to="/pantry">Špajza</RouterLink>
        <RouterLink to="/articles">Blog</RouterLink>
        <RouterLink v-if="!auth.isLoggedIn" to="/login">Prihlásiť sa</RouterLink>
          <button v-else class="nav-logout" @click="auth.logout()">
            Odhlásiť ({{ auth.username }})
          </button>
      </nav>
    </div>
  </header>

  <div class="app-body">
    <SideBar />

    <main class="container">
      <RouterView />
    </main>
  </div>
</template>