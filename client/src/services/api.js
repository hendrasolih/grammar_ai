import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

export const checkGrammar = async (sentence) => {
  const response = await api.post('/api/grammar/check', { sentence })
  return response.data.data
}

export default api
