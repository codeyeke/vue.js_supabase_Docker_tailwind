<template>
  <nav class="w-full bg-gray-900 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo or Brand Name -->
        <router-link to="/" class="text-xl font-semibold text-white hover:text-gray-300 transition">
          
             خوش آمدید
        </router-link>

        <!-- Navigation Links -->
        <div class="flex items-center space-x-6">
          <template v-if="user">
            <router-link to="/dashboard" class="text-gray-200 hover:text-white transition">
داشبورد
            </router-link>


            <button
              @click="logout"
              class="text-red-400 hover:text-red-300 transition"
            >
              خروج

            </button>
          </template>

          <template v-else>
            <router-link to="/login" class="text-gray-200 hover:text-white transition">
              ورود

            </router-link>
            <router-link to="/register" class="text-gray-200 hover:text-white transition">
              ثبت نام

            </router-link>
          </template>

          
        </div>
      </div>
    </div>
  </nav>
</template>



<script>
import { useAuth } from '../composables/useAuth'
import { supabase } from '../../supabase/config'
import { useRouter } from 'vue-router'

export default {
  setup() {
    const { user } = useAuth()
    const router = useRouter()

    const logout = async () => {
      await supabase.auth.signOut()
      router.push('/login')
    }

    return { user, logout }
  }
}
</script>
