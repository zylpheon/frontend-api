<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-4 bg-white">
    <div class="mb-8 text-center">
      <div class="inline-block border border-black px-4 py-1 mono text-xs tracking-widest mb-4">ADMIN PANEL</div>
      <h1 class="text-3xl font-semibold tracking-tight">Reset Password</h1>
    </div>

    <div class="w-full max-w-sm border border-black p-8">
      <div v-if="error" class="bg-black text-white text-xs px-4 py-2.5 mb-5 mono">{{ error }}</div>
      <div v-if="success" class="border border-black bg-gray-50 text-xs px-4 py-2.5 mb-5 mono">{{ success }}</div>

      <!-- Step 1: verify email -->
      <div v-if="step === 1">
        <p class="text-xs text-gray-500 mb-5 leading-relaxed">Masukkan email yang terdaftar untuk melanjutkan reset password.</p>
        <div class="mb-6">
          <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">EMAIL</label>
          <input v-model="email" type="email" placeholder="email@example.com" @keyup.enter="handleStep1"
            class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
        </div>
        <button @click="handleStep1" :disabled="loading"
          class="w-full bg-black text-white py-2.5 text-sm font-medium hover:bg-gray-900 transition disabled:opacity-50 flex items-center justify-center gap-2">
          <span v-if="loading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full spin"></span>
          {{ loading ? 'Memverifikasi...' : 'Verifikasi Email' }}
        </button>
      </div>

      <!-- Step 2: new password -->
      <div v-if="step === 2">
        <p class="text-xs text-gray-500 mb-5 leading-relaxed">Email <strong>{{ email }}</strong> ditemukan. Masukkan password baru Anda.</p>
        <div class="mb-4">
          <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">PASSWORD BARU</label>
          <input v-model="newPassword" type="password" placeholder="Min. 6 karakter"
            class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
        </div>
        <div class="mb-6">
          <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">KONFIRMASI PASSWORD</label>
          <input v-model="confirmPassword" type="password" placeholder="Ulangi password baru" @keyup.enter="handleStep2"
            class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
        </div>
        <button @click="handleStep2" :disabled="loading"
          class="w-full bg-black text-white py-2.5 text-sm font-medium hover:bg-gray-900 transition disabled:opacity-50 flex items-center justify-center gap-2">
          <span v-if="loading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full spin"></span>
          {{ loading ? 'Menyimpan...' : 'Reset Password' }}
        </button>
      </div>

      <div class="mt-5 text-center text-xs text-gray-500">
        <router-link to="/login" class="hover:text-black underline">← Kembali ke login</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const auth = useAuthStore()
const router = useRouter()

const step = ref(1)
const email = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const error = ref('')
const success = ref('')
const loading = ref(false)

async function handleStep1() {
  error.value = ''; success.value = ''
  if (!email.value) { error.value = 'Email wajib diisi.'; return }
  loading.value = true
  await new Promise((r) => setTimeout(r, 600))
  try {
    auth.verifyEmail(email.value)
    step.value = 2
    success.value = 'Email ditemukan. Silakan masukkan password baru.'
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

async function handleStep2() {
  error.value = ''; success.value = ''
  if (!newPassword.value || newPassword.value.length < 6) { error.value = 'Password minimal 6 karakter.'; return }
  if (newPassword.value !== confirmPassword.value) { error.value = 'Password tidak cocok.'; return }
  loading.value = true
  await new Promise((r) => setTimeout(r, 600))
  try {
    auth.resetPassword(email.value, newPassword.value)
    success.value = 'Password berhasil direset! Mengalihkan ke login...'
    setTimeout(() => router.push('/login'), 1500)
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>
