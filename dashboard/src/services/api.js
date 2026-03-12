import axios from 'axios';

// Change this to your hosted backend URL later
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://10.83.2.216:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add Interceptors for Token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminInfo');
      // window.location.href = '/login'; // Let the App handle the redirect
    }
    return Promise.reject(error);
  }
);

export const dashboardService = {
  getStats: async () => {
    try {
      // In a real app, you'd have an endpoint like /admin/stats
      // For now, we'll fetch across multiple endpoints or use a placeholder
      const users = await api.get('/auth/users'); // Example
      const pets = await api.get('/pets');
      const appointments = await api.get('/appointments');
      const adoptions = await api.get('/adoption');

      return {
        users: users.data?.length || 0,
        pets: pets.data?.length || 0,
        appointments: appointments.data?.length || 0,
        adoptions: adoptions.data?.length || 0,
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  },

  getPets: () => api.get('/pets'),
  getAppointments: () => api.get('/appointments'),
  getUsers: () => api.get('/auth/users'),
  getAdoptions: () => api.get('/adoption'),
  getVets: () => api.get('/auth/vets'),
  getPosts: () => api.get('/posts'),
  getInventory: () => api.get('/inventory'),
  updateProduct: (id, data) => api.put(`/inventory/${id}`, data),
  updateVet: (id, data) => api.put(`/auth/vets/${id}`, data),
  addVet: (data) => api.post('/auth/vets', data),
  generateReport: () => api.get('/reports/generate'),
};

export default api;
