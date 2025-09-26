<template>
  <section class="relative min-h-screen flex items-center justify-center bg-gray-900" :style="backgroundStyle"
    aria-labelledby="home-title">
    <!-- halbtransparenter Overlay -->
    <div class="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

    <!-- Inhalt -->
    <div class="relative z-10 max-w-3xl text-center px-6">
      <h1 id="home-title" class="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight">
        Welcome to Vue + Supabase Auth + Docker, Tailwind CSS
      </h1>

      <p class="mt-6 text-lg sm:text-xl text-gray-200/90">
        ورود امن با سابیس — سریع، آسان و آماده برای تولید
      </p>

      <div class="mt-8 flex flex-col sm:flex-row justify-center gap-4">
        <router-link to="/register"
          class="inline-block px-6 py-3 rounded-2xl text-base font-semibold shadow-md bg-white/90 text-gray-900 hover:scale-[1.02] transition-transform">
            ایجاد حساب کاربری
        </router-link>

        <router-link to="/login"
          class="inline-block px-6 py-3 rounded-2xl text-base font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors">
         ورود
     
        </router-link>
      </div>
    </div>

    <!-- optionaler dekorativer Footer Text -->
    <p class="absolute bottom-6 w-full text-center text-sm text-white/60 z-10">
      © {{ new Date().getFullYear() }} Deine App
    </p>
  </section>
</template>

<script setup>


import { computed } from 'vue'
const bgUrl = '../src/assets/bg_home.jpg'
const backgroundStyle = computed(() => ({
  backgroundImage: `linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.15)), url("${bgUrl}")`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat'
}))
</script>
