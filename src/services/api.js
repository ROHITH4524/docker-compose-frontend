import axios from 'axios'

const API_BASE_URL = '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Auth API
export const authAPI = {
  login: async (username, password) => {
    try {
      const response = await api.post('/login', { username, password })
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Login failed' }
    }
  },

  signup: async (username, password) => {
    try {
      const response = await api.post('/signup', { username, password })
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Signup failed' }
    }
  }
}

// Patient API
export const patientAPI = {
  getAllPatients: async () => {
    try {
      const response = await api.get('/patients')
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch patients' }
    }
  },

  addPatient: async (patientData) => {
    try {
      const response = await api.post('/patients/add', patientData)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Failed to add patient' }
    }
  }
}

export default api
