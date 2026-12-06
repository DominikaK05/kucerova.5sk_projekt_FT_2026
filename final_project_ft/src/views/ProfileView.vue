<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useProfileStore } from '@/stores/profile'
import { useCommentsStore } from '@/stores/comments'
import { ALLERGENS, DIETS } from '@/data/options'
import CheckboxGroup from '@/components/CheckboxGroup.vue'
import UserAvatar from '@/components/UserAvatar.vue'
import AppIcon from '@/components/AppIcon.vue'

interface Message {
  text: string
  ok: boolean
}

const auth = useAuthStore()
const profile = useProfileStore()
const comments = useCommentsStore()

// ---------- účet ----------
const nameInput = ref('')
const emailInput = ref('')
const profileMsg = ref<Message | null>(null)

// naplní polia aktuálnymi údajmi (aj keď sa používateľ prihlási až na tejto stránke)
watch(
  () => auth.username,
  () => {
    nameInput.value = auth.username ?? ''
    emailInput.value = auth.email
  },
  { immediate: true },
)

function saveProfile() {
  const newName = nameInput.value.trim()
  const email = emailInput.value.trim()

  if (newName === '') {
    profileMsg.value = { text: 'Meno nemôže byť prázdne.', ok: false }
    return
  }
  if (email !== '' && !/^\S+@\S+\.\S+$/.test(email)) {
    profileMsg.value = { text: 'Zadaj platný e-mail.', ok: false }
    return
  }

  const oldName = auth.username
  if (oldName && newName !== oldName) {
    if (!auth.rename(newName)) {
      profileMsg.value = { text: 'Toto meno už používa iný používateľ.', ok: false }
      return
    }
    comments.renameAuthor(oldName, newName)
  }

  auth.setEmail(email)
  profileMsg.value = { text: 'Zmeny boli uložené.', ok: true }
}

// ---------- profilovka ----------
function onFile(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file || !file.type.startsWith('image/')) return

  const reader = new FileReader()
  reader.onload = () => {
    const img = new Image()
    img.onload = () => {
      // orezanie na štvorec a zmenšenie na 128 x 128, aby sa zmestilo do localStorage
      const size = 128
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const side = Math.min(img.width, img.height)
      const sx = (img.width - side) / 2
      const sy = (img.height - side) / 2
      ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size)

      auth.setAvatar(canvas.toDataURL('image/jpeg', 0.85))
    }
    img.src = reader.result as string
  }
  reader.readAsDataURL(file)
  input.value = ''
}

// ---------- heslo (ukážka, nikam sa neukladá) ----------
const newPassword = ref('')
const repeatPassword = ref('')
const passwordMsg = ref<Message | null>(null)

function changePassword() {
  if (newPassword.value.length < 6) {
    passwordMsg.value = { text: 'Heslo musí mať aspoň 6 znakov.', ok: false }
    return
  }
  if (newPassword.value !== repeatPassword.value) {
    passwordMsg.value = { text: 'Heslá sa nezhodujú.', ok: false }
    return
  }

  newPassword.value = ''
  repeatPassword.value = ''
  passwordMsg.value = { text: 'Heslo bolo zmenené.', ok: true }
}
</script>

<template>
  <template v-if="auth.isLoggedIn">
    <section class="profile-hero">
      <div>
        <h1>Ahoj, {{ auth.username }}!</h1>
        <p class="muted">Tu si môžeš upraviť svoj účet a preferencie.</p>
      </div>
    </section>

    <section class="profile-card">
      <h2>Môj účet</h2>

      <div class="profile-account">
        <div class="profile-form">
          <label class="form-label">
            Meno
            <input v-model="nameInput" type="text" class="form-input" />
          </label>

          <label class="form-label">
            E-mail
            <input v-model="emailInput" type="email" class="form-input" placeholder="meno@example.com" />
          </label>

          <button class="btn btn-primary" @click="saveProfile">Uložiť zmeny</button>
          <p v-if="profileMsg" class="form-msg" :class="profileMsg.ok ? 'ok' : 'err'">
            {{ profileMsg.text }}
          </p>
        </div>

        <div class="profile-avatar-col">
          <UserAvatar :src="auth.avatar" size="xl" />

          <div class="profile-avatar-actions">
            <label class="btn btn-secondary btn-icon">
              <AppIcon name="photo_camera" />
              {{ auth.avatar ? 'Zmeniť fotku' : 'Nahrať fotku' }}
              <input type="file" accept="image/*" hidden @change="onFile" />
            </label>

            <button v-if="auth.avatar" class="btn btn-secondary btn-icon" @click="auth.setAvatar(null)">
              <AppIcon name="delete" />
              Odstrániť fotku
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="profile-card">
      <h2>Zmena hesla</h2>

      <div class="profile-form">
        <label class="form-label">
          Nové heslo
          <input v-model="newPassword" type="password" class="form-input" autocomplete="new-password" />
        </label>

        <label class="form-label">
          Zopakuj nové heslo
          <input v-model="repeatPassword" type="password" class="form-input" autocomplete="new-password" />
        </label>

        <button class="btn btn-primary" @click="changePassword">Zmeniť heslo</button>
        <p v-if="passwordMsg" class="form-msg" :class="passwordMsg.ok ? 'ok' : 'err'">
          {{ passwordMsg.text }}
        </p>
        <p class="muted pantry-note">
          Ukážková funkcia: aplikácia nemá server, preto sa heslo nikam neukladá.
        </p>
      </div>
    </section>
  </template>

  <template v-else>
    <h1>Môj profil</h1>
    <p class="comments-login">
      Na úpravu účtu sa musíš
      <RouterLink :to="{ name: 'login', query: { redirect: '/profile' } }">prihlásiť</RouterLink>.
      Preferencie si môžeš nastaviť aj bez prihlásenia.
    </p>
  </template>

  <section class="profile-card preferences">
    <h2>Moje preferencie</h2>
    <p class="muted">
      Zaškrtni, čomu sa chceš vyhnúť. Použijeme to ako rýchle nastavenie filtrov v receptoch a špajzi.
    </p>

    <div class="preferences-grid">
      <CheckboxGroup title="Alergie a intolerancie" :options="ALLERGENS" v-model="profile.allergens" />
      <CheckboxGroup title="Diéta" :options="DIETS" v-model="profile.diets" />
    </div>

    <button class="btn btn-secondary" @click="profile.reset()">Zrušiť všetky obmedzenia</button>
    <p class="muted pantry-note">Aplikácia nenahrádza radu lekára ani dietológa.</p>
  </section>
</template>