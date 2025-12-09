// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Automatically attach token to ALL requests (JSON or multipart)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Axios automatically sets correct Content-Type for FormData
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 unauthorized safely
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    // Token expired or invalid
    if (status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

// ------------------------
// AUTH API
// ------------------------
export const authAPI = {
  signup: (email, password) =>
    api.post('/auth/user/signup', { email, password }),

  login: (email, password) =>
    api.post('/auth/user/login', { email, password }),

  getUserProfile: () => api.get('/auth/user/me'),
};

// ------------------------
// FOOD ANALYSIS API
// ------------------------
export const foodAPI = {
  analyzeFoodImage: (imageFile) => {
    const formData = new FormData();
    formData.append('image', imageFile);

    return api.post('/main-core/analyzeFoodImage', formData, {
      headers: {
        // DO NOT manually set multipart boundary!
        // Axios sets this automatically for FormData.
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  getMonthlyReport: (month) =>
    api.post(`/main-core/getMonthlyReport?month=${month}`, {}, {
      responseType: 'blob',
    }),
};

// ------------------------
// CREDITS API
// ------------------------
export const creditsAPI = {
  addCredits: () => api.post('/pricing/addCredits?action=add'),
  reduceCredits: () => api.post('/pricing/addCredits?action=reduce'),
};

export default api;
