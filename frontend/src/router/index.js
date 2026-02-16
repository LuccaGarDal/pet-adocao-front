import { createRouter, createWebHistory } from 'vue-router'
import PetsView from '../views/PetsView.vue'

const routes = [
  {
    path: '/pets',
    name: 'pets',
    component: PetsView
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router