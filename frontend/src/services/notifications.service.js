import api from './api';

const notificationsService = {
  async getAll() {
    return api.get('/notifications');
  },

  async getUnreadCount() {
    return api.get('/notifications/unread-count');
  },

  async markAsRead(notificationId) {
    return api.put(`/notifications/${notificationId}/read`);
  },

  async delete(notificationId) {
    return api.delete(`/notifications/${notificationId}`);
  },
};

export default notificationsService;
