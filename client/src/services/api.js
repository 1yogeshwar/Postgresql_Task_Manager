import axios from 'axios';

// Read base URL from Vite env variable `VITE_API_URL` (set on Render)
// Fallback to localhost for local development
const rawApiBase = import.meta.env.VITE_API_URL;
const API_BASE = rawApiBase ? rawApiBase.replace(/\/$/, '') : 'http://localhost:5000';
const API_URL = `${API_BASE}/api`;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getTasks = () => api.get('/tasks');
export const getTaskById = (id) => api.get(`/tasks/${id}`);
export const createTask = (task) => api.post('/tasks', task);
export const updateTask = (id, task) => api.put(`/tasks/${id}`, task);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export default api;