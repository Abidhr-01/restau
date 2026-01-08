import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/home/index.vue'
import PopularDishesPage from '../pages/PopularDishes/index.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/popular-dishes', component: PopularDishesPage }
  ]
})

export default router
