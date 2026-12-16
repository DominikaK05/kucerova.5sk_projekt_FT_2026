<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppLogo from '@/components/AppLogo.vue'
import AppIcon from '@/components/AppIcon.vue'

const year = new Date().getFullYear()

// sem daj odkaz na svoj repozitár na GitHube
const REPO_URL = 'https://github.com/DominikaK05/kucerova.5sk_projekt_FT_2026'
</script>

<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-col">
        <AppLogo class="footer-logo" />
        <p class="muted">Recepty podľa tvojich obmedzení a toho, čo máš doma.</p>
      </div>

      <nav class="footer-col" aria-label="Odkazy v pätičke">
        <h3>Na stránke</h3>
        <RouterLink to="/recipes">Recepty</RouterLink>
        <RouterLink to="/pantry">Špajza</RouterLink>
        <RouterLink to="/articles">Blog</RouterLink>
        <RouterLink to="/favorites">Obľúbené</RouterLink>
      </nav>

      <div class="footer-col">
        <h3>O projekte</h3>
        <p class="muted">
          Školský projekt z predmetu Frontendové technológie (Vue 3, Pinia, Vue Router).
        </p>
        <a :href="REPO_URL" target="_blank" rel="noopener noreferrer">
          <AppIcon name="code" class="inline-icon" />
          Zdrojový kód na GitHube
        </a>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© {{ year }} Dietoru</span>
      <span>
        Fotografie sú ilustračné a pochádzajú z bezplatných zdrojov (napr. Unsplash, Pexels).
        Aplikácia nenahrádza radu lekára ani dietológa.
      </span>
    </div>
  </footer>
</template>