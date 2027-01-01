import axiosInstance from './axiosInstance.js';

export function getNotifications(params) {
  return axiosInstance.get('/notifications', { params });
}

export function getUnreadNotificationCount() {
  return axiosInstance.get('/notifications/unread-count');
}

export function markNotificationAsRead(id) {
  return axiosInstance.patch(`/notifications/${id}/read`);
}

export function markAllNotificationsAsRead() {
  return axiosInstance.patch('/notifications/read-all');
}
