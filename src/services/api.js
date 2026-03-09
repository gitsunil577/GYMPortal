import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('gym_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
};

// Plans
export const plansAPI = {
  getAll: () => api.get('/plans'),
  getById: (id) => api.get(`/plans/${id}`),
  create: (data) => api.post('/plans', data),
  update: (id, data) => api.put(`/plans/${id}`, data),
  delete: (id) => api.delete(`/plans/${id}`),
};

// Members
export const membersAPI = {
  getAll: () => api.get('/members'),
  getById: (id) => api.get(`/members/${id}`),
  update: (id, data) => api.put(`/members/${id}`, data),
  assignPlan: (id, data) => api.put(`/members/${id}/plan`, data),
  updateStatus: (id, data) => api.put(`/members/${id}/status`, data),
  delete: (id) => api.delete(`/members/${id}`),
};

// Trainers
export const trainersAPI = {
  getAll: () => api.get('/trainers'),
  getById: (id) => api.get(`/trainers/${id}`),
  create: (data) => api.post('/trainers', data),
  update: (id, data) => api.put(`/trainers/${id}`, data),
  delete: (id) => api.delete(`/trainers/${id}`),
};

// Workout Schedules
export const schedulesAPI = {
  getAll: () => api.get('/schedules'),
  getById: (id) => api.get(`/schedules/${id}`),
  create: (data) => api.post('/schedules', data),
  update: (id, data) => api.put(`/schedules/${id}`, data),
  delete: (id) => api.delete(`/schedules/${id}`),
};

// User profile & subscription
export const userAPI = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data) => api.put('/user/profile', data),
  uploadPhoto: (formData) => api.post('/user/profile/photo', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  getMyPlan: () => api.get('/user/my-plan'),
  subscribe: (planId) => api.post('/user/subscribe', { planId }),
  cancelSubscription: () => api.put('/user/subscribe/cancel'),
  getPaymentHistory: () => api.get('/user/payment-history'),
  // Progress
  getProgress: () => api.get('/user/progress'),
  addProgress: (data) => api.post('/user/progress', data),
  deleteProgress: (id) => api.delete(`/user/progress/${id}`),
  // Trainer bookings
  getTrainers: () => api.get('/user/trainers'),
  getMyBookings: () => api.get('/user/bookings'),
  createBooking: (data) => api.post('/user/bookings', data),
  cancelBooking: (id) => api.put(`/user/bookings/${id}/cancel`),
};

// Admin stats
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getSubscriptions: () => api.get('/admin/subscriptions'),
};

export default api;
