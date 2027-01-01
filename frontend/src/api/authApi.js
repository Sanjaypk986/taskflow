import axiosInstance from './axiosInstance.js';

export function registerUser(data) {
  return axiosInstance.post('/auth/register', data);
}

export function loginUser(data) {
  return axiosInstance.post('/auth/login', data);
}

export function getProfile() {
  return axiosInstance.get('/auth/profile');
}

export function logoutUser() {
  return axiosInstance.post('/auth/logout');
}
