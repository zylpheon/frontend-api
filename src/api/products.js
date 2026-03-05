import axios from 'axios'

const http = axios.create({
  baseURL: '/api',
  headers: { Accept: 'application/json' },
})

export const productApi = {
  getAll: (page = 1) => http.get(`/products?page=${page}`),
  getOne: (id) => http.get(`/products/${id}`),
  create: (formData) => http.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, formData) => {
    formData.append('_method', 'PUT')
    return http.post(`/products/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
  },
  delete: (id) => http.delete(`/products/${id}`),
}
