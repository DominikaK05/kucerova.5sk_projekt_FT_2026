<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="header">
    <div class="header-inner">
      <RouterLink to="/" class="logo">LOGO</RouterLink>
      <nav class="nav">
        <RouterLink to="/">Domov</RouterLink>
        <RouterLink to="/recipes">Recepty</RouterLink>
        <RouterLink to="/pantry">Špajza</RouterLink>
        <RouterLink to="/profile">Profil</RouterLink>
      </nav>
    </div>
  </header>

  <main class="container">
    <RouterView />
  </main>
</template>