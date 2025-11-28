import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000 // 10 second timeout
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear invalid tokens
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const auth = {
  loginDoctor: (credentials) => api.post('/api/auth/doctors/login', credentials),
  loginPatient: (credentials) => api.post('/api/auth/patients/login', credentials),
  registerDoctor: (data) => api.post('/api/auth/doctors/register', data),
  registerPatient: (data) => api.post('/api/auth/patients/register', data),
};

export const doctors = {
  getAll: () => api.get('/api/doctors'),
  getOne: (id) => api.get(`/api/doctors/${id}`),
  getSlots: (id, date) => api.get(`/api/doctors/${id}/slots?date=${date}`),
  updateProfile: (data) => api.put('/api/doctors/profile', data),
  setAvailability: (available) => api.put('/api/doctors/availability', { available })
};

export const appointments = {
  book: (data) => api.post('/api/appointments/book', data),
  getMyAppointments: () => api.get('/api/appointments/my'),
  getDoctorAppointments: () => api.get('/api/appointments/doctor'),
  cancel: (id) => api.put(`/api/appointments/cancel/${id}`),
  complete: (id) => api.put(`/api/appointments/complete/${id}`)
};

export default api;