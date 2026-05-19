import axios from 'axios'

// All requests go through Vite's proxy → Spring Boot :8081
const BASE = '/api'

const api = axios.create({
  baseURL: BASE,
  headers: { 'Content-Type': 'application/json' }
})

export const productApi = {
  /** GET /viewAllProducts → List<Product> */
  getAll: () => api.get('/viewAllProducts'),

  /** GET /viewProduct/{id} → Product */
  getById: (id) => api.get(`/viewProduct/${id}`),

  /** POST /addProduct  body: { name, description, price, photoUrl } → String */
  create: (data) => api.post('/addProduct', data),

  /** PATCH /updateProduct  body: { id, name, description, price, photoUrl } → String */
  update: (data) => api.patch('/updateProduct', data),

  /** DELETE /deleteProduct/{id} → String */
  remove: (id) => api.delete(`/deleteProduct/${id}`)
}
