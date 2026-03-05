<template>
  <Transition name="fade">
    <div
      v-if="modelValue"
      class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      @click.self="$emit('update:modelValue', false)"
    >
      <Transition name="slide">
        <div v-if="modelValue" class="bg-white border border-black w-full max-w-lg max-h-[90vh] overflow-y-auto">

          <!-- Header -->
          <div class="flex items-center justify-between border-b border-black px-6 py-4 sticky top-0 bg-white">
            <h2 class="mono text-xs tracking-widest font-medium">
              {{ mode === 'create' ? 'TAMBAH PRODUK' : mode === 'edit' ? 'EDIT PRODUK' : 'DETAIL PRODUK' }}
            </h2>
            <button @click="$emit('update:modelValue', false)" class="text-gray-400 hover:text-black text-2xl leading-none">&times;</button>
          </div>

          <!-- Body -->
          <div class="px-6 py-5">

            <!-- View mode -->
            <div v-if="mode === 'view'" class="space-y-4">
              <img v-if="product.image" :src="product.image" alt="Gambar produk"
                class="w-full h-48 object-cover border border-gray-200" />
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <p class="text-xs mono text-gray-400 tracking-widest mb-1">ID</p>
                  <p class="font-semibold mono">{{ product.id }}</p>
                </div>
                <div>
                  <p class="text-xs mono text-gray-400 tracking-widest mb-1">STOK</p>
                  <p class="font-semibold">{{ product.stock }}</p>
                </div>
              </div>
              <div>
                <p class="text-xs mono text-gray-400 tracking-widest mb-1">NAMA PRODUK</p>
                <p class="font-semibold text-lg">{{ product.name }}</p>
              </div>
              <div>
                <p class="text-xs mono text-gray-400 tracking-widest mb-1">DESKRIPSI</p>
                <p class="text-sm text-gray-600 leading-relaxed">{{ product.description || 'Tidak ada deskripsi.' }}</p>
              </div>
              <div>
                <p class="text-xs mono text-gray-400 tracking-widest mb-1">HARGA</p>
                <p class="text-2xl font-semibold">{{ formatCurrency(product.price) }}</p>
              </div>
              <div class="grid grid-cols-2 gap-4 text-xs mono pt-3 border-t border-gray-100">
                <div>
                  <p class="text-gray-400 tracking-widest mb-0.5">DIBUAT</p>
                  <p>{{ formatDate(product.created_at) }}</p>
                </div>
                <div>
                  <p class="text-gray-400 tracking-widest mb-0.5">DIPERBARUI</p>
                  <p>{{ formatDate(product.updated_at) }}</p>
                </div>
              </div>
            </div>

            <!-- Create / Edit form -->
            <form v-else @submit.prevent="handleSubmit" class="space-y-4">
              <div v-if="formError" class="bg-black text-white text-xs px-4 py-2.5 mono">{{ formError }}</div>

              <div>
                <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">NAMA PRODUK *</label>
                <input v-model="form.name" type="text" placeholder="Nama produk"
                  class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
              </div>

              <div>
                <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">DESKRIPSI</label>
                <textarea v-model="form.description" rows="3" placeholder="Deskripsi produk..."
                  class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black resize-none"></textarea>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">HARGA *</label>
                  <input v-model="form.price" type="number" step="0.01" min="0" placeholder="0.00"
                    class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
                </div>
                <div>
                  <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">STOK *</label>
                  <input v-model="form.stock" type="number" min="0" placeholder="0"
                    class="w-full border border-black px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black" />
                </div>
              </div>

              <div>
                <label class="block text-xs mono tracking-widest mb-1.5 text-gray-500">
                  GAMBAR {{ mode === 'edit' ? '(kosongkan jika tidak diubah)' : '*' }}
                </label>
                <input type="file" accept="image/jpeg,image/png,image/jpg,image/gif,image/svg+xml"
                  @change="handleFileChange"
                  class="w-full border border-black px-3 py-2 text-sm text-gray-500" />
                <div v-if="imagePreview" class="mt-2">
                  <img :src="imagePreview" class="w-full h-36 object-cover border border-gray-200" alt="Preview" />
                </div>
                <div v-else-if="mode === 'edit' && product.image" class="mt-2">
                  <p class="text-xs text-gray-400 mono mb-1.5">Gambar saat ini:</p>
                  <img :src="product.image" class="w-20 h-20 object-cover border border-gray-200" alt="Gambar saat ini" />
                </div>
              </div>
            </form>
          </div>

          <!-- Footer -->
          <div class="px-6 py-4 border-t border-black flex justify-end gap-3 sticky bottom-0 bg-white">
            <button @click="$emit('update:modelValue', false)"
              class="border border-black px-5 py-2 text-xs mono hover:bg-gray-50 transition">
              TUTUP
            </button>
            <button v-if="mode !== 'view'" @click="handleSubmit" :disabled="loading"
              class="bg-black text-white px-5 py-2 text-xs mono hover:bg-gray-900 transition disabled:opacity-50 flex items-center gap-2">
              <span v-if="loading" class="w-3 h-3 border border-white border-t-transparent rounded-full spin"></span>
              {{ loading ? 'MENYIMPAN...' : (mode === 'create' ? 'SIMPAN' : 'PERBARUI') }}
            </button>
          </div>

        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useProductStore } from '../stores/products.js'
import { useToast } from '../composables/useToast.js'

const props = defineProps({
  modelValue: Boolean,
  mode: { type: String, default: 'create' }, // 'create' | 'edit' | 'view'
  product: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['update:modelValue', 'saved'])

const store = useProductStore()
const { show: showToast } = useToast()

const form = ref({ name: '', description: '', price: '', stock: '' })
const imageFile = ref(null)
const imagePreview = ref('')
const formError = ref('')
const loading = ref(false)

// Populate form when opening in edit mode
watch(() => props.modelValue, (open) => {
  if (!open) return
  formError.value = ''
  imageFile.value = null
  imagePreview.value = ''
  if (props.mode === 'edit') {
    form.value = {
      name: props.product.name || '',
      description: props.product.description || '',
      price: props.product.price || '',
      stock: props.product.stock ?? '',
    }
  } else {
    form.value = { name: '', description: '', price: '', stock: '' }
  }
})

function handleFileChange(e) {
  const file = e.target.files[0]
  if (!file) return
  imageFile.value = file
  const reader = new FileReader()
  reader.onload = (ev) => (imagePreview.value = ev.target.result)
  reader.readAsDataURL(file)
}

async function handleSubmit() {
  formError.value = ''
  const { name, price, stock } = form.value

  if (!name.trim()) { formError.value = 'Nama produk wajib diisi.'; return }
  if (!price) { formError.value = 'Harga wajib diisi.'; return }
  if (stock === '' || stock === null) { formError.value = 'Stok wajib diisi.'; return }
  if (props.mode === 'create' && !imageFile.value) { formError.value = 'Gambar wajib diunggah.'; return }

  const fd = new FormData()
  fd.append('name', form.value.name)
  fd.append('description', form.value.description)
  fd.append('price', form.value.price)
  fd.append('stock', form.value.stock)
  if (imageFile.value) fd.append('image', imageFile.value)

  loading.value = true
  try {
    if (props.mode === 'create') {
      await store.createProduct(fd)
      showToast('Produk berhasil ditambahkan!')
    } else {
      await store.updateProduct(props.product.id, fd)
      showToast('Produk berhasil diperbarui!')
    }
    emit('update:modelValue', false)
    emit('saved')
  } catch (err) {
    const msg = err.response?.data?.message || 'Terjadi kesalahan. Coba lagi.'
    formError.value = msg
  } finally {
    loading.value = false
  }
}

function formatCurrency(val) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val)
}
function formatDate(str) {
  if (!str) return '—'
  return new Date(str).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>
