<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

type Mode = 'login' | 'register'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const mode = ref<Mode>('login')
const busy = ref(false)
const error = ref('')

const identifier = ref('')
const password = ref('')

const regName = ref('')
const regEmail = ref('')
const regPassword = ref('')
const regRepeat = ref('')

function switchMode(m: Mode) {
  mode.value = m
  error.value = ''
}

// po úspechu vráti používateľku tam, odkiaľ prišla
function goBack() {
  const redirect = route.query.redirect
  const target = typeof redirect === 'string' && redirect.startsWith('/') ? redirect : '/'
  router.push(target)
}

async function submitLogin() {
  error.value = ''
  busy.value = true
  const result = await auth.login(identifier.value, password.value)
  busy.value = false

  if (result.ok) goBack()
  else error.value = result.error ?? 'Prihlásenie sa nepodarilo.'
}

async function submitRegister() {
  error.value = ''

  if (regPassword.value !== regRepeat.value) {
    error.value = 'Heslá sa nezhodujú.'
    return
  }

  busy.value = true
  const result = await auth.register(regName.value, regEmail.value, regPassword.value)
  busy.value = false

  if (result.ok) goBack()
  else error.value = result.error ?? 'Registrácia sa nepodarila.'
}
</script>

<template>
  <div class="login-box">
    <template v-if="auth.isLoggedIn">
      <h1>Si prihlásená</h1>
      <p>Prihlásený používateľ: <strong>{{ auth.username }}</strong></p>
      <RouterLink to="/" class="btn btn-primary">Na domovskú stránku</RouterLink>
      <button class="btn btn-secondary" @click="auth.logout()">Odhlásiť sa</button>
    </template>

    <template v-else>
      <div class="auth-tabs">
        <button class="auth-tab" :class="{ active: mode === 'login' }" @click="switchMode('login')">
          Prihlásenie
        </button>
        <button class="auth-tab" :class="{ active: mode === 'register' }" @click="switchMode('register')">
          Registrácia
        </button>
      </div>

      <form v-if="mode === 'login'" class="auth-form" @submit.prevent="submitLogin">
        <label class="form-label">
          Meno alebo e-mail
          <input v-model="identifier" type="text" class="form-input" autocomplete="username" required />
        </label>

        <label class="form-label">
          Heslo
          <input v-model="password" type="password" class="form-input" autocomplete="current-password" required />
        </label>

        <p v-if="error" class="form-msg err">{{ error }}</p>

        <button type="submit" class="btn btn-primary" :disabled="busy">Prihlásiť sa</button>

        <p class="muted auth-switch">
          Nemáš účet?
          <button type="button" class="link-btn" @click="switchMode('register')">Zaregistruj sa</button>
        </p>
      </form>

      <form v-else class="auth-form" @submit.prevent="submitRegister">
        <label class="form-label">
          Meno
          <input v-model="regName" type="text" class="form-input" autocomplete="username" required />
        </label>

        <label class="form-label">
          E-mail
          <input v-model="regEmail" type="email" class="form-input" autocomplete="email" required />
        </label>

        <label class="form-label">
          Heslo (aspoň 6 znakov)
          <input v-model="regPassword" type="password" class="form-input" autocomplete="new-password" required />
        </label>

        <label class="form-label">
          Zopakuj heslo
          <input v-model="regRepeat" type="password" class="form-input" autocomplete="new-password" required />
        </label>

        <p v-if="error" class="form-msg err">{{ error }}</p>

        <button type="submit" class="btn btn-primary" :disabled="busy">Vytvoriť účet</button>

        <p class="muted auth-switch">
          Už máš účet?
          <button type="button" class="link-btn" @click="switchMode('login')">Prihlás sa</button>
        </p>
      </form>

      <p class="muted pantry-note">
        Ukážková aplikácia: účty sa ukladajú len v tomto prehliadači. Nepoužívaj svoje skutočné heslo.
      </p>
    </template>
  </div>
</template>