import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

type Mode = 'light' | 'dark'

function systemMode(): Mode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

// výber režimu sa pamätá v prehliadači
export const useThemeStore = defineStore(
  'theme',
  () => {
    const mode = ref<Mode>(systemMode())
    const isDark = computed(() => mode.value === 'dark')

    // nastaví atribút na <html>, podľa ktorého CSS prepína farby
    watch(
      mode,
      (m) => {
        document.documentElement.dataset.theme = m
      },
      { immediate: true },
    )

    function toggle() {
      mode.value = isDark.value ? 'light' : 'dark'
    }

    return { mode, isDark, toggle }
  },
  { persist: true },
)