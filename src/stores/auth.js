import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const USERS_KEY = 'admin_panel_users'
const SESSION_KEY = 'admin_panel_session'

// ── Seed default admin account ──
const seedAdmin = () => {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  if (!users.find((u) => u.email === 'admin@example.com')) {
    users.push({ name: 'Administrator', email: 'admin@example.com', password: 'password' })
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }
}
seedAdmin()

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref(JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'))

  const isLoggedIn = computed(() => !!currentUser.value)

  function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }

  // ── Login ──
  function login(email, password) {
    const users = getUsers()
    const user = users.find((u) => u.email === email && u.password === password)
    if (!user) throw new Error('Email atau password salah.')
    const session = { name: user.name, email: user.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    currentUser.value = session
  }

  // ── Register ──
  function register(name, email, password) {
    const users = getUsers()
    if (users.find((u) => u.email === email)) throw new Error('Email sudah terdaftar.')
    users.push({ name, email, password })
    saveUsers(users)
  }

  // ── Reset Password ──
  function verifyEmail(email) {
    const users = getUsers()
    const user = users.find((u) => u.email === email)
    if (!user) throw new Error('Email tidak ditemukan.')
  }

  function resetPassword(email, newPassword) {
    const users = getUsers()
    const user = users.find((u) => u.email === email)
    if (!user) throw new Error('Email tidak ditemukan.')
    user.password = newPassword
    saveUsers(users)
  }

  // ── Logout ──
  function logout() {
    localStorage.removeItem(SESSION_KEY)
    currentUser.value = null
  }

  return { currentUser, isLoggedIn, login, register, verifyEmail, resetPassword, logout }
})
