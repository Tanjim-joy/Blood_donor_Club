import axios from 'axios'

// Empty in dev (Vite proxy handles it), full URL in prod
const baseURL = import.meta.env.VITE_API_BASE || ''

const api = axios.create({
  baseURL: baseURL + '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// Response interceptor for consistent error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error ||
      (error.code === 'ECONNREFUSED' ? 'Cannot connect to the server. Is the API running?' : error.message)
    return Promise.reject(new Error(message))
  }
)

export const getDonors = (params) => api.get('/donors', { params }).then(r => r.data)
export const createDonor = (data) => api.post('/donors', data).then(r => r.data)
export const updateDonor = (id, data) => api.put(`/donors/${id}`, data).then(r => r.data)
export const deleteDonor = (id) => api.delete(`/donors/${id}`).then(r => r.data)
export const getRequests = (params) => api.get('/requests', { params }).then(r => r.data)
export const createRequest = (data) => api.post('/requests', data).then(r => r.data)
export const updateRequestStatus = (id, status) => api.put(`/requests/${id}/status`, { status }).then(r => r.data)
export const deleteRequest = (id) => api.delete(`/requests/${id}`).then(r => r.data)
export const getStats = () => api.get('/stats').then(r => r.data)

export default api
