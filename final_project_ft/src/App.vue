<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import SideBar from '@/components/SideBar.vue'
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