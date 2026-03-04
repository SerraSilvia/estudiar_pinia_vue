import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home.vue')
    },
    {
      path: '/botiga',
      name: 'botiga',
      component: () => import('../views/Botiga.vue')
    },
    {
      path: '/coctel/:id',
      name: 'detalle',
      component: () => import('../views/Coctel.vue'),
      props: true
    }

  ],
})

export default router
