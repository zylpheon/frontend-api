<template>
  <header class="border-b border-black flex items-center justify-between px-6 py-3 sticky top-0 bg-white z-40">
    <div class="flex items-center gap-4">
      <span class="mono text-xs tracking-widest font-medium">ADMIN PANEL</span>
      <span class="text-gray-300 hidden sm:inline">|</span>
      <span class="text-sm text-gray-400 hidden sm:inline">Products Management</span>
    </div>

    <div class="flex items-center gap-4">
      <div class="text-right hidden sm:block">
        <p class="text-sm font-medium leading-tight">{{ auth.currentUser?.name }}</p>
        <p class="text-xs text-gray-400 mono">{{ auth.currentUser?.email }}</p>
      </div>
      <button
        @click="handleLogout"
        class="border border-black px-4 py-1.5 text-xs mono tracking-wider hover:bg-black hover:text-white transition"
      >
        LOGOUT
      </button>
    </div>
  </header>
</template>

<script setup>
import { useAuthStore } from '../stores/auth.js'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

function handleLogout() {
  auth.logout()
  router.push('/login')
}
</script>
