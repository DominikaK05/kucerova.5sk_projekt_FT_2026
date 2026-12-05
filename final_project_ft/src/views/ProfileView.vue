<script setup lang="ts">
import { useProfileStore } from '@/stores/profile'
import { ALLERGENS, DIETS } from '@/data/options'
import CheckboxGroup from '@/components/CheckboxGroup.vue'

const profile = useProfileStore()
</script>

<template>
  <h1>Môj profil</h1>
  <p class="muted">
    Zaškrtni, čomu sa chceš vyhnúť. Recepty sa podľa toho budú filtrovať.
    Aplikácia nenahrádza radu lekára.
  </p>

  <div class="profile-grid">
    <CheckboxGroup title="Alergie a intolerancie" :options="ALLERGENS" v-model="profile.allergens" />
    <CheckboxGroup title="Diéta" :options="DIETS" v-model="profile.diets" />
  </div>

  <button class="btn btn-secondary" @click="profile.reset()">Zrušiť všetky obmedzenia</button>
</template>