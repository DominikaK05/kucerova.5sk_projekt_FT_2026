<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const name = ref('')

function submit() {
  auth.login(name.value)
  if (auth.isLoggedIn) {
    // vráti ťa tam, odkiaľ si prišla (napr. na recept)
    const target = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    router.push(target)
  }
}
</script>

<template>
  <div class="login-box">
    <template v-if="auth.isLoggedIn">
      <h1>Prihlásenie</h1>
      <p>Aktuálne prihlásený používateľ: <strong>{{ auth.username }}</strong></p>
      <button class="btn btn-secondary" @click="auth.logout()">Odhlásiť sa</button>
    </template>

    <template v-else>
      <h1>Prihlásenie</h1>
      <p class="muted">Stačí zadať meno, heslo nie je potrebné.</p>

      <input
        v-model="name"
        type="text"
        class="search-bar"
        placeholder="Tvoje meno"
        @keydown.enter="submit"
      />
      <button class="btn btn-primary" :disabled="name.trim() === ''" @click="submit">
        Prihlásiť sa
      </button>
    </template>
  </div>
</template>