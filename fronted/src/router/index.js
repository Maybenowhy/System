import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { requiresAuth: false, title: '登录' },
  },
  {
    path: '/',
    component: () => import('../components/Layout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: () => import('../views/Dashboard.vue'),
        meta: { title: '仪表盘' },
      },
      {
        path: 'users',
        name: 'UserManage',
        component: () => import('../views/UserManage.vue'),
        meta: { requiresAdmin: true, title: '用户管理' },
      },
      {
        path: 'verify',
        name: 'Verify',
        component: () => import('../views/Verify.vue'),
        meta: { title: '身份验证' },
      },
      {
        path: 'audit',
        name: 'AuditLog',
        component: () => import('../views/AuditLog.vue'),
        meta: { title: '审计日志' },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue'),
    meta: { requiresAuth: false, title: '页面未找到' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  const needsAuth = to.matched.some((r) => r.meta.requiresAuth)
  if (needsAuth && !auth.token) {
    return { name: 'Login' }
  }

  const needsAdmin = to.matched.some((r) => r.meta.requiresAdmin)
  if (needsAdmin && auth.user?.role !== 'admin') {
    return { name: 'Dashboard' }
  }
})

router.afterEach((to) => {
  const title = to.meta.title
  document.title = title ? `${title} - 身份验证系统` : '身份验证系统'
})

export default router
