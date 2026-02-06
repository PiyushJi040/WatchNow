import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const userAPI = {
  register: (data) => api.post('/users/register', data),
  login: (data) => api.post('/users/login', data),
  getProfile: () => api.get('/users/profile'),
};

export const contentAPI = {
  getAll: (params) => api.get('/content', { params }),
  getById: (id) => api.get(`/content/${id}`),
  addToWatchlist: (id) => api.post(`/content/${id}/watchlist`),
  removeFromWatchlist: (id) => api.delete(`/content/${id}/watchlist`),
  getWatchlist: () => api.get('/content/user/watchlist'),
  incrementView: (id) => api.post(`/content/${id}/view`),
};

export const subscriptionAPI = {
  get: () => api.get('/subscription'),
  upgrade: (plan) => api.post('/subscription/upgrade', { plan }),
  cancel: () => api.post('/subscription/cancel'),
};

export default api;
