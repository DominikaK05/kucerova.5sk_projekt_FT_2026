import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

interface Account {
  id: string
  name: string
  email: string
  avatar: string | null
  salt: string
  passwordHash: string
}

export interface AuthResult {
  ok: boolean
  error?: string
}

const EMAIL_RE = /^\S+@\S+\.\S+$/

// heslo sa neukladá ako text, ale ako hash so soľou
async function hashPassword(password: string, salt: string) {
  const data = new TextEncoder().encode(`${salt}:${password}`)
  const buffer = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export const useAuthStore = defineStore(
  'auth',
  () => {
    const accounts = ref<Account[]>([])
    const currentId = ref<string | null>(null)

    const user = computed(() => accounts.value.find((a) => a.id === currentId.value))
    const isLoggedIn = computed(() => user.value !== undefined)
    const userId = computed(() => user.value?.id ?? null)
    const username = computed(() => user.value?.name ?? null)
    const email = computed(() => user.value?.email ?? '')
    const avatar = computed(() => user.value?.avatar ?? null)

    async function register(name: string, mail: string, password: string): Promise<AuthResult> {
      const n = name.trim()
      const m = mail.trim().toLowerCase()

      if (n === '') return { ok: false, error: 'Zadaj meno.' }
      if (!EMAIL_RE.test(m)) return { ok: false, error: 'Zadaj platný e-mail.' }
      if (password.length < 6) return { ok: false, error: 'Heslo musí mať aspoň 6 znakov.' }
      if (accounts.value.some((a) => a.name.toLowerCase() === n.toLowerCase())) {
        return { ok: false, error: 'Toto meno už niekto používa.' }
      }
      if (accounts.value.some((a) => a.email === m)) {
        return { ok: false, error: 'Tento e-mail je už zaregistrovaný.' }
      }

      const salt = crypto.randomUUID()
      const account: Account = {
        id: crypto.randomUUID(),
        name: n,
        email: m,
        avatar: null,
        salt,
        passwordHash: await hashPassword(password, salt),
      }

      accounts.value.push(account)
      currentId.value = account.id
      return { ok: true }
    }

    // prihlásiť sa dá menom alebo e-mailom
    async function login(identifier: string, password: string): Promise<AuthResult> {
      const id = identifier.trim().toLowerCase()
      const failed: AuthResult = { ok: false, error: 'Nesprávne meno alebo heslo.' }

      const account = accounts.value.find((a) => a.name.toLowerCase() === id || a.email === id)
      if (!account) return failed

      const hash = await hashPassword(password, account.salt)
      if (hash !== account.passwordHash) return failed

      currentId.value = account.id
      return { ok: true }
    }

    function logout() {
      currentId.value = null
    }

    function updateAccount(newName: string, newEmail: string): AuthResult {
      const acc = user.value
      if (!acc) return { ok: false, error: 'Nie si prihlásená.' }

      const n = newName.trim()
      const m = newEmail.trim().toLowerCase()

      if (n === '') return { ok: false, error: 'Meno nemôže byť prázdne.' }
      if (!EMAIL_RE.test(m)) return { ok: false, error: 'Zadaj platný e-mail.' }
      if (accounts.value.some((a) => a.id !== acc.id && a.name.toLowerCase() === n.toLowerCase())) {
        return { ok: false, error: 'Toto meno už používa iný používateľ.' }
      }
      if (accounts.value.some((a) => a.id !== acc.id && a.email === m)) {
        return { ok: false, error: 'Tento e-mail už používa iný používateľ.' }
      }

      acc.name = n
      acc.email = m
      return { ok: true }
    }

    async function changePassword(current: string, next: string): Promise<AuthResult> {
      const acc = user.value
      if (!acc) return { ok: false, error: 'Nie si prihlásená.' }

      if ((await hashPassword(current, acc.salt)) !== acc.passwordHash) {
        return { ok: false, error: 'Súčasné heslo nie je správne.' }
      }
      if (next.length < 6) return { ok: false, error: 'Nové heslo musí mať aspoň 6 znakov.' }

      acc.salt = crypto.randomUUID()
      acc.passwordHash = await hashPassword(next, acc.salt)
      return { ok: true }
    }

    function setAvatar(dataUrl: string | null) {
      const acc = user.value
      if (acc) acc.avatar = dataUrl
    }

    return {
      accounts,
      currentId,
      isLoggedIn,
      userId,
      username,
      email,
      avatar,
      register,
      login,
      logout,
      updateAccount,
      changePassword,
      setAvatar,
    }
  },
  { persist: { key: 'auth-v2' } },
)