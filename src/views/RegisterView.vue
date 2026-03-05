<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-4 bg-white">
    <div class="mb-8 text-center">
      <div class="inline-block border border-black px-4 py-1 mono text-xs tracking-widest mb-4">ADMIN PANEL</div>
      <h1 class="text-3xl font-semibold tracking-tight">Buat Akun</h1>
    </div>

    <div class="w-full max-w-sm border border-black p-8">
      <div v-if="error" class="bg-black text-white text-xs px-4 py-2.5 mb-5 mono">{{ error }}</div>
      <div v-if="success" class="border border-black bg-gray-50 text-xs px-4 py-2.5 mb-5 mono">{{ success }}</div>

      <div class="mb-4">
        <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">NAMA LENGKAP</label>
        <input v-model="form.name" type="text" placeholder="John Doe"
          class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
      </div>

      <div class="mb-4">
        <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">EMAIL</label>
        <input v-model="form.email" type="email" placeholder="email@example.com"
          class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
      </div>

      <div class="mb-4">
        <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">PASSWORD</label>
        <input v-model="form.password" type="password" placeholder="Min. 6 karakter"
          class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
      </div>

      <div class="mb-6">
        <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">KONFIRMASI PASSWORD</label>
        <input v-model="form.confirmPassword" type="password" placeholder="Ulangi password" @keyup.enter="handleRegister"
          class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
      </div>

      <button @click="handleRegister" :disabled="loading"
        class="w-full bg-black text-white py-2.5 text-sm font-medium hover:bg-gray-900 transition disabled:opacity-50 flex items-center justify-center gap-2">
        <span v-if="loading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full spin"></span>
        {{ loading ? 'Mendaftar...' : 'Buat Akun' }}
      </button>

      <div class="mt-5 text-center text-xs text-gray-500">
        Sudah punya akun?
        <router-link to="/login" class="hover:text-black underline ml-1">Masuk</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const auth = useAuthStore()
const router = useRouter()

const form = reactive({ name: '', email: '', password: '', confirmPassword: '' })
const error = ref('')
const success = ref('')
const loading = ref(false)

async function handleRegister() {
  error.value = ''; success.value = ''
  const { name, email, password, confirmPassword } = form
  if (!name || !email || !password) { error.value = 'Semua field wajib diisi.'; return }
  if (password.length < 6) { error.value = 'Password minimal 6 karakter.'; return }
  if (password !== confirmPassword) { error.value = 'Password tidak cocok.'; return }

  loading.value = true
  await new Promise((r) => setTimeout(r, 600))
  try {
    auth.register(name, email, password)
    success.value = 'Akun berhasil dibuat! Mengalihkan ke halaman login...'
    Object.assign(form, { name: '', email: '', password: '', confirmPassword: '' })
    setTimeout(() => router.push('/login'), 1500)
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>
