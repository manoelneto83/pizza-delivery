import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || 'http://192.168.68.112:3000/api/v1'

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Optional interceptors can be added here
api.interceptors.response.use(
  (response) => {
    // API schema compliance: { data: [...] }
    return response
  },
  (error) => {
    // API schema compliance: { error: "msg", code: "CODE" }
    return Promise.reject(error)
  }
)

export default api
