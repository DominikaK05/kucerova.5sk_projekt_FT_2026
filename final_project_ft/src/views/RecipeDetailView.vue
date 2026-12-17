<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRecipesStore } from '@/stores/recipes'
import { useHistoryStore } from '@/stores/history'
import FavoriteButton from '@/components/FavoriteButton.vue'
import CommentSection from '@/components/CommentSection.vue'
import RecipeImage from '@/components/RecipeImage.vue'
import AppIcon from '@/components/AppIcon.vue'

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

    <RecipeImage :recipe-id="recipe.id" :alt="recipe.name" class="recipe-image-wide" />

    <div class="detail-heading">
      <h1>{{ recipe.name }}</h1>
      <p class="muted">{{ recipe.description }}</p>
      <div class="detail-meta">
        <span class="detail-time">
          <AppIcon name="schedule" class="inline-icon" />
            {{ recipe.time }} min
        </span>
        <span v-if="recipe.servings" class="detail-time">
          <AppIcon name="restaurant" class="inline-icon" />
            {{ recipe.servings }} porcií
        </span>
        <span v-if="recipe.difficulty" class="detail-time difficulty-rating">
          <AppIcon
            v-for="level in 3"
            :key="level"
            name="chef_hat"
            class="inline-icon difficulty-icon"
            :class="{ 'is-active': level <= recipe.difficulty }"
            :filled="level <= recipe.difficulty"
          />
        </span>
      </div>
    </div>

    <div class="badges detail-badges">
      <span v-for="t in recipe.tags" :key="t" class="badge">{{ t }}</span>
      <span v-for="a in recipe.allergens" :key="a" class="badge warn">
        <AppIcon name="warning" class="inline-icon" />
        {{ a }}
      </span>
    </div>

    <div class="columns">
      <section class="box">
        <h2>Suroviny</h2>
        <ul class="ingredient-list">
          <li v-for="(i, index) in recipe.ingredients" :key="`${i.name}-${index}`">
            <span v-if="i.amount" class="ingredient-amount">{{ i.amount }}</span>
            <span class="ingredient-name">{{ i.text ?? i.name }}</span>
          </li>
        </ul>
      </section>

      <section class="box">
        <h2>Postup</h2>
        <ol>
          <li v-for="(s, index) in recipe.steps" :key="index">{{ s }}</li>
        </ol>
      </section>
    </div>

    <p v-if="recipe.source" class="recipe-source">
      <AppIcon name="link" class="inline-icon" />
      Zdroj:
      <template v-if="recipe.source.author">{{ recipe.source.author }}, </template>
      <a
        v-if="recipe.source.url"
        :href="recipe.source.url"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ recipe.source.site }}
      </a>
      <template v-else>{{ recipe.source.site }}</template>
    </p>

    <CommentSection type="recipe" :id="recipe.id" />
  </article>

  <p v-else>Recept sa nenašiel.</p>
</template>