import api from './axios';

export const productsAPI = {
  getAll: () => api.get('/datas'),
  getById: (id) => api.get(`/datas/${id}`),
  create: (data) => api.post('/datas', data),
  update: (id, data) => api.put(`/datas/${id}`, data),
  delete: (id) => api.delete(`/datas/${id}`)
};

// Slides API
export const slidesAPI = {
  getAll: () => api.get('/slide'),
  getById: (id) => api.get(`/slide/${id}`),
  create: (data) => api.post('/slide', data),
  update: (id, data) => api.put(`/slide/${id}`, data),
  delete: (id) => api.delete(`/slide/${id}`)
};


export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  getCurrentUser: () => api.get('/auth/me'),
  getAllUsers: () => api.get('/login'), // Hozircha saqlab qo'yamiz
  register: (userData) => api.post('/login', userData),
  getUserById: (id) => api.get(`/login/${id}`),
  updateUser: (id, data) => api.put(`/login/${id}`, data),
  deleteUser: (id) => api.delete(`/login/${id}`)
};


export const categoriesAPI = {
  getAll: () => api.get('/category'),
  getById: (id) => api.get(`/category/${id}`),
  create: (data) => api.post('/category', data),
  update: (id, data) => api.put(`/category/${id}`, data),
  delete: (id) => api.delete(`/category/${id}`)
};


export const wishlistAPI = {
  getAll: (userId) => api.get(`/liked?user_id=${userId}`),
  getById: (id) => api.get(`/liked/${id}`),
  add: (productData) => api.post('/liked', {
    data_id: productData.id,
    user_id: productData.user_id
  }),
  remove: (productId, userId) => api.delete(`/liked/${productId}?user_id=${userId}`)
};


export const cartAPI = {
  getAll: (userId) => api.get(`/basket?user_id=${userId}`),
  getById: (id) => api.get(`/basket/${id}`),
  add: (productData) => api.post('/basket', {
    data_id: productData.id,
    user_id: productData.user_id
  }),
  update: (id, data) => api.put(`/basket/${id}`, data),
  remove: (id) => api.delete(`/basket/${id}`)
};
