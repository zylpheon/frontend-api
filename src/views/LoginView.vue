<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-4 bg-white">
    <div class="mb-8 text-center">
      <div class="inline-block border border-black px-4 py-1 mono text-xs tracking-widest mb-4">ADMIN PANEL</div>
      <h1 class="text-3xl font-semibold tracking-tight">Masuk</h1>
    </div>

    <div class="w-full max-w-sm border border-black p-8">
      <div v-if="error" class="bg-black text-white text-xs px-4 py-2.5 mb-5 mono">{{ error }}</div>

      <div class="mb-4">
        <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">EMAIL</label>
        <input v-model="email" type="email" placeholder="admin@example.com" @keyup.enter="handleLogin"
          class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
      </div>

      <div class="mb-6">
        <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">PASSWORD</label>
        <input v-model="password" type="password" placeholder="••••••••" @keyup.enter="handleLogin"
          class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
      </div>

      <button @click="handleLogin" :disabled="loading"
        class="w-full bg-black text-white py-2.5 text-sm font-medium hover:bg-gray-900 transition disabled:opacity-50 flex items-center justify-center gap-2">
        <span v-if="loading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full spin"></span>
        {{ loading ? 'Memproses...' : 'Masuk' }}
      </button>

      <div class="mt-5 flex justify-between text-xs text-gray-500">
        <router-link to="/register" class="hover:text-black underline">Buat akun baru</router-link>
        <router-link to="/forgot-password" class="hover:text-black underline">Lupa password?</router-link>
      </div>
    </div>

    <p class="mt-5 text-xs text-gray-300 mono">Default: admin@example.com / password</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  error.value = ''
  if (!email.value || !password.value) { error.value = 'Email dan password wajib diisi.'; return }
  loading.value = true
  await new Promise((r) => setTimeout(r, 600))
  try {
    auth.login(email.value, password.value)
    router.push('/dashboard')
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>
