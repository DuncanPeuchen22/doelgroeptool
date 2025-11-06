import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../components/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import { getAuth, onAuthStateChanged } from 'firebase/auth'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/login', name: 'Login', component: Login },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard, meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

function getCurrentUser() {
  return new Promise((resolve, reject) => {
    const remove = onAuthStateChanged(getAuth(), (user) => {
      remove()
      resolve(user)
    }, reject)
  })
}

router.beforeEach(async (to, from, next) => {
  if (to.matched.some((rec) => rec.meta.requiresAuth)) {
    const user = await getCurrentUser()
    if (!user) return next({ name: 'Login' })
    return next()
  }

  // prevent logged-in user from visiting login
  if (to.name === 'Login') {
    const user = await getCurrentUser()
    if (user) return next({ name: 'Dashboard' })
  }

  next()
})

export default router
