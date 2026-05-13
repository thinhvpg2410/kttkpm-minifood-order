import axios from 'axios';
import BASE_URLS from '../config/api';

// User Service API
export const userApi = axios.create({ baseURL: BASE_URLS.USER_SERVICE });

// Food Service API
export const foodApi = axios.create({ baseURL: BASE_URLS.FOOD_SERVICE });

// Order Service API
export const orderApi = axios.create({ baseURL: BASE_URLS.ORDER_SERVICE });

// Payment Service API
export const paymentApi = axios.create({ baseURL: BASE_URLS.PAYMENT_SERVICE });

// Auth helpers
export const authService = {
  register: (data) => userApi.post('/register', data),
  login: (data) => userApi.post('/login', data),
  getUsers: () => userApi.get('/users'),
};

export const foodService = {
  getAll: () => foodApi.get('/foods'),
  getById: (id) => foodApi.get(`/foods/${id}`),
  create: (data) => foodApi.post('/foods', data),
  update: (id, data) => foodApi.put(`/foods/${id}`, data),
  delete: (id) => foodApi.delete(`/foods/${id}`),
};

export const orderService = {
  create: (data) => orderApi.post('/orders', data),
  getAll: () => orderApi.get('/orders'),
  getById: (id) => orderApi.get(`/orders/${id}`),
  getByUser: (userId) => orderApi.get(`/orders/user/${userId}`),
  updateStatus: (id, status) => orderApi.put(`/orders/${id}/status`, { status }),
};

export const paymentService = {
  process: (data) => paymentApi.post('/payments', data),
  getAll: () => paymentApi.get('/payments'),
  getByOrder: (orderId) => paymentApi.get(`/payments/order/${orderId}`),
};
