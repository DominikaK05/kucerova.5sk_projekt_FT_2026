<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useProfileStore } from '@/stores/profile'
import { CATEGORIES, TASTES, ALLERGENS, DIETS, NUTRITION } from '@/data/options'
import CheckboxGroup from '@/components/CheckboxGroup.vue'
import IngredientChip from '@/components/IngredientChip.vue'
import AppIcon from '@/components/AppIcon.vue'

type GroupKey = 'categories' | 'tastes' | 'allergens' | 'diets' | 'nutrition'

interface Chip {
  key: string
  label: string
  remove: () => void
}

interface Group {
  key: GroupKey
  title: string
  icon: string
  options: string[]
  pills: boolean
  chipPrefix?: string
}

const time = defineModel<number>('time', { default: 60 })
const categories = defineModel<string[]>('categories', { default: () => [] })
const tastes = defineModel<string[]>('tastes', { default: () => [] })
const allergens = defineModel<string[]>('allergens', { default: () => [] })
const diets = defineModel<string[]>('diets', { default: () => [] })
const nutrition = defineModel<string[]>('nutrition', { default: () => [] })

const profile = useProfileStore()

// na mobile sa panel zbalí pod tlačidlo
const expanded = ref(false)

// ktoré skupiny sú rozbalené
const open = reactive<Record<string, boolean>>({
  time: true,
  categories: true,
  tastes: false,
  allergens: true,
  diets: false,
  nutrition: false,
})

const TIME_OPTIONS = [
  { value: 15, label: 'do 15 min' },
  { value: 30, label: 'do 30 min' },
  { value: 45, label: 'do 45 min' },
  { value: 60, label: 'Akýkoľvek' },
]

const groups: Group[] = [
  { key: 'categories', title: 'Kategória', icon: 'category', options: CATEGORIES, pills: true },
  { key: 'tastes', title: 'Chuť', icon: 'local_dining', options: TASTES, pills: true, chipPrefix: 'chuť: ' },
  { key: 'allergens', title: 'Alergie a intolerancie', icon: 'warning', options: ALLERGENS, pills: false, chipPrefix: 'bez: ' },
  { key: 'diets', title: 'Diéta', icon: 'eco', options: DIETS, pills: false },
  { key: 'nutrition', title: 'Výživa', icon: 'nutrition', options: NUTRITION, pills: false },
]

const values = { categories, tastes, allergens, diets, nutrition }

function getGroup(key: GroupKey) {
  return values[key].value
}

function setGroup(key: GroupKey, value: string[]) {
  values[key].value = value
}

// štítok sa zapína a vypína kliknutím (výber viacerých naraz)
function toggle(key: GroupKey, value: string) {
  const current = getGroup(key)
  setGroup(key, current.includes(value) ? current.filter((v) => v !== value) : [...current, value])
}

// ---------- preferencie z profilu ----------
const hasProfile = computed(() => profile.allergens.length > 0 || profile.diets.length > 0)

function applyProfile() {
  allergens.value = [...profile.allergens]
  diets.value = [...profile.diets]
}

// ---------- zvolené filtre ako čipy ----------
const chips = computed<Chip[]>(() => {
  const list: Chip[] = []

  if (time.value < 60) {
    list.push({
      key: 'time',
      label: `do ${time.value} min`,
      remove: () => {
        time.value = 60
      },
    })
  }

  groups.forEach((g) => {
    getGroup(g.key).forEach((v) =>
      list.push({
        key: `${g.key}-${v}`,
        label: `${g.chipPrefix ?? ''}${v}`,
        remove: () =>
          setGroup(
            g.key,
            getGroup(g.key).filter((x) => x !== v),
          ),
      }),
    )
  })

  return list
})

function reset() {
  time.value = 60
  categories.value = []
  tastes.value = []
  allergens.value = []
  diets.value = []
  nutrition.value = []
}
</script>

<template>
  <aside class="filter-panel" :class="{ 'is-open': expanded }">
    <button type="button" class="filter-panel-head" @click="expanded = !expanded">
      <span class="filter-panel-title">
        <AppIcon name="tune" />
        Filtre
        <span v-if="chips.length" class="filter-count">{{ chips.length }}</span>
      </span>
      <AppIcon :name="expanded ? 'expand_less' : 'expand_more'" class="filter-panel-toggle" />
    </button>

    <div class="filter-panel-body">
      <div v-if="chips.length" class="filter-active">
        <IngredientChip v-for="c in chips" :key="c.key" :label="c.label" @remove="c.remove()" />
        <button type="button" class="filter-reset" @click="reset">
          <AppIcon name="restart_alt" class="inline-icon" />
          Zrušiť všetko
        </button>
      </div>

      <div class="filter-profile">
        <button
          type="button"
          class="btn btn-secondary btn-icon"
          :disabled="!hasProfile"
          @click="applyProfile"
        >
          <AppIcon name="person" />
          Použiť moje preferencie z profilu
        </button>
        <p v-if="!hasProfile" class="muted filter-profile-hint">
          Zatiaľ nemáš žiadne preferencie.
          <RouterLink to="/profile">Nastav ich v profile.</RouterLink>
        </p>
      </div>

      <section class="filter-group">
        <button type="button" class="filter-group-head" @click="open.time = !open.time">
          <span><AppIcon name="schedule" /> Čas prípravy</span>
          <AppIcon :name="open.time ? 'expand_less' : 'expand_more'" />
        </button>

        <div v-show="open.time" class="filter-group-body">
          <div class="filter-pills">
            <button
              v-for="o in TIME_OPTIONS"
              :key="o.value"
              type="button"
              class="filter-pill"
              :class="{ active: time === o.value }"
              @click="time = o.value"
            >
              {{ o.label }}
            </button>
          </div>
        </div>
      </section>

      <section v-for="g in groups" :key="g.key" class="filter-group">
        <button type="button" class="filter-group-head" @click="open[g.key] = !open[g.key]">
          <span>
            <AppIcon :name="g.icon" />
            {{ g.title }}
            <span v-if="getGroup(g.key).length" class="filter-count">{{ getGroup(g.key).length }}</span>
          </span>
          <AppIcon :name="open[g.key] ? 'expand_less' : 'expand_more'" />
        </button>

        <div v-show="open[g.key]" class="filter-group-body">
          <div v-if="g.pills" class="filter-pills">
            <button
              v-for="o in g.options"
              :key="o"
              type="button"
              class="filter-pill"
              :class="{ active: getGroup(g.key).includes(o) }"
              @click="toggle(g.key, o)"
            >
              {{ o }}
            </button>
          </div>

          <CheckboxGroup
            v-else
            :options="g.options"
            :model-value="getGroup(g.key)"
            @update:model-value="setGroup(g.key, $event)"
          />
        </div>
      </section>

      <p class="muted filter-note">Filtre sú len orientačné a nenahrádzajú radu lekára ani dietológa.</p>
    </div>
  </aside>
</template>