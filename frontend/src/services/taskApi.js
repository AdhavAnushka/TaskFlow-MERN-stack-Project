import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });

export const taskApi = {
  getAll: async (params = {}) => (await api.get('/tasks', { params })).data.tasks,
  create: async (payload) => (await api.post('/tasks', payload)).data.task,
  update: async (id, payload) => (await api.put(`/tasks/${id}`, payload)).data.task,
  remove: async (id) => (await api.delete(`/tasks/${id}`)).data
};

export function getErrorMessage(error) {
  return error.response?.data?.message || error.message || 'Something went wrong. Please try again.';
}
