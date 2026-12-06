import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

interface UserProfile {
  email: string
  avatar: string | null
}

export const useAuthStore = defineStore(
  'auth',
  () => {
    const username = ref<string | null>(null)
    const profiles = ref<Record<string, UserProfile>>({})

    const isLoggedIn = computed(() => username.value !== null)
    const current = computed(() => (username.value ? profiles.value[username.value] : undefined))
    const email = computed(() => current.value?.email ?? '')
    const avatar = computed(() => current.value?.avatar ?? null)

    function ensureProfile(name: string) {
      if (!profiles.value[name]) {
        profiles.value[name] = { email: '', avatar: null }
      }
    }

    function login(name: string) {
      const trimmed = name.trim()
      if (trimmed === '') return
      ensureProfile(trimmed)
      username.value = trimmed
    }

    function logout() {
      username.value = null
    }

    // vráti false, ak je meno prázdne alebo ho už používa niekto iný
    function rename(newName: string): boolean {
      const trimmed = newName.trim()
      const old = username.value
      if (!old || trimmed === '') return false
      if (trimmed === old) return true
      if (profiles.value[trimmed]) return false

      ensureProfile(old)
      profiles.value[trimmed] = profiles.value[old] as UserProfile
      delete profiles.value[old]
      username.value = trimmed
      return true
    }

    function setEmail(value: string) {
      if (!username.value) return
      ensureProfile(username.value)
      ;(profiles.value[username.value] as UserProfile).email = value.trim()
    }

    function setAvatar(dataUrl: string | null) {
      if (!username.value) return
      ensureProfile(username.value)
      ;(profiles.value[username.value] as UserProfile).avatar = dataUrl
    }

    return { username, profiles, isLoggedIn, email, avatar, login, logout, rename, setEmail, setAvatar }
  },
  { persist: true },
)