<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRecipesStore } from '@/stores/recipes'
import { useHistoryStore } from '@/stores/history'
import FavoriteButton from '@/components/FavoriteButton.vue'
import CommentSection from '@/components/CommentSection.vue'

const props = defineProps<{ id: string }>()
const store = useRecipesStore()
const history = useHistoryStore()

const recipe = computed(() => store.getById(Number(props.id)))

// zapíše recept do histórie pri otvorení (aj pri zmene id v adrese)
watch(
  () => props.id,
  (id) => history.addRecipe(Number(id)),
  { immediate: true },
)
</script>

<template>
  <article v-if="recipe">
    <div class="detail-top">
      <RouterLink to="/recipes" class="back">← Späť na recepty</RouterLink>
      <FavoriteButton type="recipe" :id="recipe.id" />
    </div>

    <div class="detail-title">
      <span class="detail-emoji">{{ recipe.emoji }}</span>
      <div>
        <h1>{{ recipe.name }}</h1>
        <p class="muted">{{ recipe.description }} · ⏱ {{ recipe.time }} min</p>
      </div>
    </div>

    <div class="badges detail-badges">
      <span v-for="t in recipe.tags" :key="t" class="badge">{{ t }}</span>
      <span v-for="a in recipe.allergens" :key="a" class="badge warn">⚠️ {{ a }}</span>
    </div>

    <div class="columns">
      <section class="box">
        <h2>Suroviny</h2>
        <ul>
          <li v-for="i in recipe.ingredients" :key="i">{{ i }}</li>
        </ul>
      </section>

      <section class="box">
        <h2>Postup</h2>
        <ol>
          <li v-for="(s, index) in recipe.steps" :key="index">{{ s }}</li>
        </ol>
      </section>
    </div>

    <CommentSection type="recipe" :id="recipe.id" />
  </article>

  <p v-else>Recept sa nenašiel.</p>
</template>