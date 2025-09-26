import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Register from '../views/Register.vue'
import { supabase } from '../../supabase/config'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'Register', component: Register },
  { 
    path: '/dashboard', 
    name: 'Dashboard', 
    component: Dashboard,
    meta: { requiresAuth: true } 
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})


router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.meta.requiresAuth

  const { data: { session } } = await supabase.auth.getSession()

  if (requiresAuth && !session) {

    next({ name: 'Login' })
  } else if ((to.name === 'Login' || to.name === 'Register') && session) {
  
    next({ name: 'Dashboard' })
  } else {
    next() 
  }
})

export default router
