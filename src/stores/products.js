import { defineStore } from 'pinia'
import { ref } from 'vue'
import { productApi } from '../api/products.js'

export const useProductStore = defineStore('products', () => {
  const products = ref([])
  const meta = ref({ current_page: 1, last_page: 1, per_page: 10, total: 0 })
  const loading = ref(false)
  const apiOnline = ref(false)

  async function fetchProducts(page = 1) {
    loading.value = true
    try {
      const { data } = await productApi.getAll(page)
      products.value = data.data || []
      meta.value = data.meta || meta.value
      apiOnline.value = true
    } catch {
      apiOnline.value = false
      throw new Error('Gagal memuat data. Periksa koneksi ke server Laravel.')
    } finally {
      loading.value = false
    }
  }

  async function createProduct(formData) {
    const { data } = await productApi.create(formData)
    return data
  }

  async function updateProduct(id, formData) {
    const { data } = await productApi.update(id, formData)
    return data
  }

  async function deleteProduct(id) {
    await productApi.delete(id)
  }

  return { products, meta, loading, apiOnline, fetchProducts, createProduct, updateProduct, deleteProduct }
})
