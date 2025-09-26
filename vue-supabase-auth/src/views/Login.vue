<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 via-purple-200 to-pink-100">
    <div class="w-full max-w-md bg-black p-8 rounded-lg shadow-lg ">
      <h2 class="text-2xl font-bold text-center mb-6 text-white">ورود حساب کاربری 
</h2>

      <form @submit.prevent="login" class="space-y-4">
        <input
          v-model="email"
          type="email"
          placeholder="Email"
          required
          class="w-full px-4 py-2  text-white border border-gray-700 rounded-md focus:outline-none focus:ring-2 "
        />

        <input
          v-model="password"
          type="password"
          placeholder="Password"
          required
          class="w-full px-4 py-2  text-white border border-gray-700 rounded-md focus:outline-none focus:ring-2 "
        />

        <button
          type="submit"
          class="w-full bg-pink-100 text-black font-semibold py-2 rounded-md hover:bg-pink-200 transition-colors"
        >
          ورود

        </button>
      </form>

      <p v-if="error" class="mt-4 text-sm text-red-500 text-center">
        {{ error }}
      </p>
    </div>
  </div>
</template>



<script>
import { ref } from 'vue'
import { supabase } from '../../supabase/config'
import { useRouter } from 'vue-router'

export default {
  setup() {
    const email = ref('')
    const password = ref('')
    const error = ref(null)
    const router = useRouter()

    const login = async () => {
      error.value = null

      const { data, error: loginError } = await supabase.auth.signInWithPassword({
        email: email.value,
        password: password.value
      })

      if (loginError) {
        error.value = loginError.message
        return
      }

      if (data.session) {
        router.push('/dashboard')
      } else {
        error.value = 'Login failed: no session returned.'
      }
    }

    return { email, password, login, error }
  }
}
</script>

