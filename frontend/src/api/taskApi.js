import axiosInstance from './axiosInstance.js';

export function createTask(data) {
  return axiosInstance.post('/tasks', data);
}

export function getTasks(params) {
  return axiosInstance.get('/tasks', { params });
}

export function getTaskById(id) {
  return axiosInstance.get(`/tasks/${id}`);
}

export function updateTask(id, data) {
  return axiosInstance.put(`/tasks/${id}`, data);
}

export function deleteTask(id) {
  return axiosInstance.delete(`/tasks/${id}`);
}
