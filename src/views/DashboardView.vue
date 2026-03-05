<template>
  <div class="min-h-screen flex flex-col bg-white">
    <AppNavbar />

    <main class="flex-1 p-6 max-w-7xl mx-auto w-full">

      <!-- Stats -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div class="border border-black p-4">
          <p class="text-xs mono text-gray-400 tracking-widest mb-1">TOTAL PRODUK</p>
          <p class="text-3xl font-semibold">{{ store.meta.total ?? 0 }}</p>
        </div>
        <div class="border border-black p-4">
          <p class="text-xs mono text-gray-400 tracking-widest mb-1">HALAMAN</p>
          <p class="text-3xl font-semibold">
            {{ store.meta.current_page }}<span class="text-lg text-gray-400">/{{ store.meta.last_page }}</span>
          </p>
        </div>
        <div class="border border-black p-4">
          <p class="text-xs mono text-gray-400 tracking-widest mb-1">PER HALAMAN</p>
          <p class="text-3xl font-semibold">{{ store.meta.per_page }}</p>
        </div>
        <div class="border border-black p-4">
          <p class="text-xs mono text-gray-400 tracking-widest mb-1">STATUS API</p>
          <p class="text-sm font-semibold flex items-center gap-2 mt-1">
            <span :class="store.apiOnline ? 'bg-black' : 'bg-gray-300'" class="w-2.5 h-2.5 rounded-full inline-block"></span>
            {{ store.apiOnline ? 'Online' : 'Offline' }}
          </p>
        </div>
      </div>

      <!-- Action bar -->
      <div class="flex flex-col sm:flex-row gap-3 mb-4 items-start sm:items-center justify-between">
        <div class="flex gap-2 w-full sm:w-auto">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari nama produk..."
            class="border border-black px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black w-full sm:w-64"
          />
          <button @click="loadProducts(store.meta.current_page)" :disabled="store.loading"
            class="border border-black px-4 py-2 text-sm mono hover:bg-black hover:text-white transition disabled:opacity-40">
            <span v-if="store.loading" class="w-3.5 h-3.5 border border-black border-t-transparent rounded-full spin inline-block"></span>
            <span v-else>↻</span>
          </button>
        </div>
        <button @click="openCreate"
          class="bg-black text-white px-5 py-2 text-xs mono tracking-widest hover:bg-gray-900 transition whitespace-nowrap">
          + TAMBAH PRODUK
        </button>
      </div>

      <!-- Error banner -->
      <div v-if="loadError" class="bg-black text-white text-xs px-4 py-2.5 mono mb-4">{{ loadError }}</div>

      <!-- Table -->
      <div class="border border-black overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="border-b border-black bg-black text-white">
            <tr>
              <th class="text-left px-4 py-3 mono text-xs tracking-widest font-normal w-10">#</th>
              <th class="text-left px-4 py-3 mono text-xs tracking-widest font-normal">NAMA</th>
              <th class="text-left px-4 py-3 mono text-xs tracking-widest font-normal hidden md:table-cell">DESKRIPSI</th>
              <th class="text-left px-4 py-3 mono text-xs tracking-widest font-normal">HARGA</th>
              <th class="text-left px-4 py-3 mono text-xs tracking-widest font-normal">STOK</th>
              <th class="text-left px-4 py-3 mono text-xs tracking-widest font-normal hidden sm:table-cell">GAMBAR</th>
              <th class="text-right px-4 py-3 mono text-xs tracking-widest font-normal">AKSI</th>
            </tr>
          </thead>
          <tbody>
            <!-- Loading -->
            <tr v-if="store.loading">
              <td colspan="7" class="text-center py-16 text-gray-400 mono text-xs">
                <span class="w-5 h-5 border-2 border-black border-t-transparent rounded-full spin inline-block"></span>
                <span class="ml-3">Memuat data...</span>
              </td>
            </tr>
            <!-- Empty -->
            <tr v-else-if="filteredProducts.length === 0">
              <td colspan="7" class="text-center py-16 text-gray-300 mono text-xs tracking-widest">
                — TIDAK ADA DATA —
              </td>
            </tr>
            <!-- Rows -->
            <tr v-for="(product, idx) in filteredProducts" :key="product.id"
              class="tr-hover border-b border-gray-100 last:border-0 transition-colors">
              <td class="px-4 py-3 mono text-xs text-gray-400">
                {{ (store.meta.current_page - 1) * store.meta.per_page + idx + 1 }}
              </td>
              <td class="px-4 py-3 font-medium">{{ product.name }}</td>
              <td class="px-4 py-3 text-gray-500 max-w-xs hidden md:table-cell">
                <span class="line-clamp-1 block">{{ product.description || '—' }}</span>
              </td>
              <td class="px-4 py-3 mono text-sm">{{ formatCurrency(product.price) }}</td>
              <td class="px-4 py-3">
                <span :class="product.stock < 10 ? 'bg-black text-white' : 'border border-black'"
                  class="px-2 py-0.5 text-xs mono inline-block">
                  {{ product.stock }}
                </span>
              </td>
              <td class="px-4 py-3 hidden sm:table-cell">
                <img v-if="product.image" :src="product.image" alt="img"
                  class="w-10 h-10 object-cover border border-gray-200" />
                <span v-else class="text-gray-300 mono text-xs">—</span>
              </td>
              <td class="px-4 py-3 text-right">
                <div class="flex gap-1.5 justify-end">
                  <button @click="openView(product)"
                    class="border border-black px-2.5 py-1 text-xs mono hover:bg-black hover:text-white transition">
                    LIHAT
                  </button>
                  <button @click="openEdit(product)"
                    class="border border-black px-2.5 py-1 text-xs mono hover:bg-black hover:text-white transition">
                    EDIT
                  </button>
                  <button @click="openDelete(product)"
                    class="border border-black px-2.5 py-1 text-xs mono hover:bg-black hover:text-white transition">
                    ✕
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="store.meta.last_page > 1" class="flex items-center justify-between mt-4 text-xs mono">
        <span class="text-gray-400">
          Halaman {{ store.meta.current_page }} dari {{ store.meta.last_page }} &mdash; {{ store.meta.total }} produk
        </span>
        <div class="flex gap-1">
          <button v-for="page in store.meta.last_page" :key="page"
            @click="loadProducts(page)"
            :class="page === store.meta.current_page ? 'bg-black text-white' : 'border border-black hover:bg-black hover:text-white'"
            class="w-8 h-8 transition text-xs">
            {{ page }}
          </button>
        </div>
      </div>

    </main>

    <!-- Modals -->
    <ProductModal
      v-model="showModal"
      :mode="modalMode"
      :product="selectedProduct"
      @saved="loadProducts(store.meta.current_page)"
    />

    <DeleteConfirm
      v-model="showDelete"
      :product-name="selectedProduct.name"
      :loading="deleteLoading"
      @confirm="handleDelete"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useProductStore } from '../stores/products.js'
import { useToast } from '../composables/useToast.js'
import AppNavbar from '../components/AppNavbar.vue'
import ProductModal from '../components/ProductModal.vue'
import DeleteConfirm from '../components/DeleteConfirm.vue'

const store = useProductStore()
const { show: showToast } = useToast()

const searchQuery = ref('')
const loadError = ref('')

// Modal
const showModal = ref(false)
const modalMode = ref('create')
const selectedProduct = ref({})

// Delete
const showDelete = ref(false)
const deleteLoading = ref(false)

const filteredProducts = computed(() => {
  const q = searchQuery.value.toLowerCase()
  if (!q) return store.products
  return store.products.filter(
    (p) => p.name.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q)
  )
})

async function loadProducts(page = 1) {
  loadError.value = ''
  try {
    await store.fetchProducts(page)
  } catch (e) {
    loadError.value = e.message
  }
}

function openCreate() {
  selectedProduct.value = {}
  modalMode.value = 'create'
  showModal.value = true
}

function openView(product) {
  selectedProduct.value = product
  modalMode.value = 'view'
  showModal.value = true
}

function openEdit(product) {
  selectedProduct.value = product
  modalMode.value = 'edit'
  showModal.value = true
}

function openDelete(product) {
  selectedProduct.value = product
  showDelete.value = true
}

async function handleDelete() {
  deleteLoading.value = true
  try {
    await store.deleteProduct(selectedProduct.value.id)
    showDelete.value = false
    showToast('Produk berhasil dihapus!')
    loadProducts(store.meta.current_page)
  } catch {
    showToast('Gagal menghapus produk.', 'error')
  } finally {
    deleteLoading.value = false
  }
}

function formatCurrency(val) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val)
}

onMounted(() => loadProducts())
</script>
