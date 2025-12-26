import { createRouter, createWebHistory } from 'vue-router'
import pinia from '@/stores'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { requiresUser: true },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
  },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@/views/AdminView.vue'),
    meta: { requiresAdmin: true },
  },
  {
    path: '/admin/login',
    name: 'adminLogin',
    component: () => import('@/views/AdminLoginView.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to) => {
  const authStore = useAuthStore(pinia)

  if (to.meta.requiresUser) {
    try {
      await authStore.ensureUserAuth()
    } catch {
      return { name: 'login' }
    }
  }

  if (to.meta.requiresAdmin) {
    try {
      await authStore.ensureAdminAuth()
    } catch {
      return { name: 'adminLogin' }
    }
  }

  return true
})

export default router
