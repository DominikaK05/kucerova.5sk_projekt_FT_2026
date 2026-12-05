import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import RecipesView from '@/views/RecipesView.vue'
import RecipeDetailView from '@/views/RecipeDetailView.vue'
import PantryView from '@/views/PantryView.vue'
import ProfileView from '@/views/ProfileView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/recipes', name: 'recipes', component: RecipesView },
    { path: '/recipes/:id', name: 'recipe-detail', component: RecipeDetailView, props: true },
    { path: '/pantry', name: 'pantry', component: PantryView },
    { path: '/profile', name: 'profile', component: ProfileView },
  ],
})

export default router