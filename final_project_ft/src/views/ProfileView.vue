<script setup lang="ts">
import { ref, watch } from 'vue'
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

// naplní polia údajmi prihláseného účtu
watch(
  () => auth.userId,
  () => {
    nameInput.value = auth.username ?? ''
    emailInput.value = auth.email
  },
  { immediate: true },
)

function saveProfile() {
  const oldName = auth.username
  const result = auth.updateAccount(nameInput.value, emailInput.value)

  if (!result.ok) {
    profileMsg.value = { text: result.error ?? 'Zmeny sa nepodarilo uložiť.', ok: false }
    return
  }

  // po zmene mena prepíše autora aj pri starých komentároch
  if (oldName && auth.username && oldName !== auth.username) {
    comments.renameAuthor(oldName, auth.username)
  }

  emailInput.value = auth.email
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
      // orezanie na štvorec a zmenšenie, aby sa zmestilo do localStorage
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

// ---------- heslo ----------
const currentPassword = ref('')
const newPassword = ref('')
const repeatPassword = ref('')
const passwordMsg = ref<Message | null>(null)

async function changePassword() {
  if (newPassword.value !== repeatPassword.value) {
    passwordMsg.value = { text: 'Nové heslá sa nezhodujú.', ok: false }
    return
  }

  const result = await auth.changePassword(currentPassword.value, newPassword.value)

  if (result.ok) {
    currentPassword.value = ''
    newPassword.value = ''
    repeatPassword.value = ''
    passwordMsg.value = { text: 'Heslo bolo zmenené.', ok: true }
  } else {
    passwordMsg.value = { text: result.error ?? 'Heslo sa nepodarilo zmeniť.', ok: false }
  }
}
</script>

<template>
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
        Súčasné heslo
        <input v-model="currentPassword" type="password" class="form-input" autocomplete="current-password" />
      </label>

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
    </div>
  </section>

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