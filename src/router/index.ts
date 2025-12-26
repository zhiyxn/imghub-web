import { createRouter, createWebHistory } from 'vue-router'
import pinia from '@/stores'
import { useAuthStore } from '@/stores/auth'

const HomeView = () => import('@/views/HomeView.vue')
const LoginView = () => import('@/views/LoginView.vue')
const AdminView = () => import('@/views/AdminView.vue')
const AdminLoginView = () => import('@/views/AdminLoginView.vue')
const NotFoundView = () => import('@/views/NotFoundView.vue')

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { requiresUser: true },
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminView,
    meta: { requiresAdmin: true },
  },
  {
    path: '/admin/login',
    name: 'adminLogin',
    component: AdminLoginView,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: NotFoundView,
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
