<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 via-purple-200 to-pink-100">
    <div class="w-full max-w-md bg-black p-8 rounded-lg shadow-lg">
      <h2 class="text-2xl font-bold text-center mb-6 text-white">ثبت حساب کاربری</h2>

      <form @submit.prevent="register" class="space-y-4">
       <input
  v-model="email"
  type="email"
  placeholder="Email"
  required
  class="w-full px-4 py-2 bg-white text-black border border-gray-700 rounded-md focus:outline-none focus:ring-2"
/>

<input
  v-model="password"
  type="password"
  placeholder="Password"
  required
  class="w-full px-4 py-2 bg-white text-black border border-gray-700 rounded-md focus:outline-none focus:ring-2"
/>


        <button
          type="submit"
          class="w-full bg-pink-100 text-black font-semibold py-2 rounded-md hover:bg-pink-200 transition-colors"
        >
          ثبت نام

        </button>
      </form>

      <p v-if="error" class="mt-4 text-sm text-red-500 text-center">
        {{ error }}
      </p>
      <p v-if="success" class="mt-4 text-sm text-green-500 text-center">
        {{ success }}
      </p>
    </div>
  </div>
</template>


<script>
import { ref } from 'vue'
import { supabase } from '../../supabase/config'

export default {
  setup() {
    const email = ref('')
    const password = ref('')
    const error = ref(null)
    const success = ref(null)

    const register = async () => {
      error.value = null
      success.value = null

      const { data, error: authError } = await supabase.auth.signUp({
        email: email.value,
        password: password.value
      })

      if (authError) {
        error.value = authError.message
        return
      }

      success.value = 'User registered successfully!'
      email.value = ''
      password.value = ''
    }

    return { email, password, register, error, success }
  }
}
</script>
