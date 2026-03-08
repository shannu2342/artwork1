import axios from 'axios';

const getDefaultApiBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  if (typeof window !== 'undefined') {
    const { hostname } = window.location;
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return 'http://localhost:5000/api';
    }
  }

  return '/api';
};

const api = axios.create({
  baseURL: getDefaultApiBaseUrl(),
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('limitless-admin-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const publicApi = {
  getSiteData: () => api.get('/public/site'),
  submitRegistration: (payload) => api.post('/public/registrations', payload),
};

export const authApi = {
  login: (payload) => api.post('/auth/login', payload),
  me: () => api.get('/auth/me'),
};

export const adminApi = {
  getSummary: () => api.get('/admin/summary'),
  getSiteConfig: () => api.get('/admin/site'),
  saveSiteConfig: (payload) => api.put('/admin/site', payload),

  listSections: () => api.get('/admin/sections'),
  createSection: (payload) => api.post('/admin/sections', payload),
  updateSection: (id, payload) => api.put(`/admin/sections/${id}`, payload),
  deleteSection: (id) => api.delete(`/admin/sections/${id}`),

  listTeam: () => api.get('/admin/team'),
  createTeam: (payload) => api.post('/admin/team', payload),
  updateTeam: (id, payload) => api.put(`/admin/team/${id}`, payload),
  deleteTeam: (id) => api.delete(`/admin/team/${id}`),

  listGallery: () => api.get('/admin/gallery'),
  createGallery: (payload) => api.post('/admin/gallery', payload),
  updateGallery: (id, payload) => api.put(`/admin/gallery/${id}`, payload),
  deleteGallery: (id) => api.delete(`/admin/gallery/${id}`),

  listWorkshops: () => api.get('/admin/workshops'),
  createWorkshop: (payload) => api.post('/admin/workshops', payload),
  updateWorkshop: (id, payload) => api.put(`/admin/workshops/${id}`, payload),
  deleteWorkshop: (id) => api.delete(`/admin/workshops/${id}`),

  listPosts: () => api.get('/admin/posts'),
  createPost: (payload) => api.post('/admin/posts', payload),
  updatePost: (id, payload) => api.put(`/admin/posts/${id}`, payload),
  deletePost: (id) => api.delete(`/admin/posts/${id}`),

  listRegistrations: () => api.get('/admin/registrations'),
  updateRegistrationStatus: (id, status) =>
    api.patch(`/admin/registrations/${id}/status`, { status }),
  deleteRegistration: (id) => api.delete(`/admin/registrations/${id}`),

  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/admin/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default api;
