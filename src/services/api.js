import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach Bearer token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('crm_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('crm_token');
      localStorage.removeItem('crm_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ========== Auth ==========
export const loginAdmin = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const getMe = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

// ========== Leads ==========
export const getLeads = async (params = {}) => {
  const { page = 1, limit = 10, search, status, sort } = params;
  const queryParams = new URLSearchParams();
  queryParams.append('page', page);
  queryParams.append('limit', limit);
  if (search) queryParams.append('search', search);
  if (status && status !== 'All') queryParams.append('status', status);
  if (sort) queryParams.append('sort', sort);
  const response = await api.get(`/leads?${queryParams.toString()}`);
  return response.data;
};

export const getLead = async (id) => {
  const response = await api.get(`/leads/${id}`);
  return response.data;
};

export const createLead = async (data) => {
  const response = await api.post('/leads', data);
  return response.data;
};

export const updateLead = async (id, data) => {
  const response = await api.put(`/leads/${id}`, data);
  return response.data;
};

export const deleteLead = async (id) => {
  const response = await api.delete(`/leads/${id}`);
  return response.data;
};

export const getLeadStats = async () => {
  const response = await api.get('/leads/stats');
  return response.data;
};

export const exportLeads = async (status) => {
  const params = status && status !== 'All' ? `?status=${status}` : '';
  const response = await api.get(`/leads/export${params}`, {
    responseType: 'blob',
  });
  return response.data;
};

// ========== Public Lead ==========
export const createPublicLead = async (data) => {
  const response = await api.post('/leads/public', data);
  return response.data;
};

// ========== Notes ==========
export const addNote = async (leadId, content) => {
  const response = await api.post(`/leads/${leadId}/notes`, { content });
  return response.data;
};

export const getNotes = async (leadId) => {
  const response = await api.get(`/leads/${leadId}/notes`);
  return response.data;
};

export default api;
