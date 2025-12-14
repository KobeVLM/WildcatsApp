import { apiFetch } from './api.config';

// Notifications Service
export const notificationsService = {
  // Get all notifications for current user
  async getAll() {
    return apiFetch('/notifications');
  },

  // Get unread notifications count
  async getUnreadCount() {
    return apiFetch('/notifications/unread-count');
  },

  // Mark notification as read
  async markAsRead(id) {
    return apiFetch(`/notifications/${id}/read`, {
      method: 'PUT',
    });
  },

  // Mark all notifications as read
  async markAllAsRead() {
    return apiFetch('/notifications/mark-all-read', {
      method: 'PUT',
    });
  },

  // Delete notification
  async delete(id) {
    return apiFetch(`/notifications/${id}`, {
      method: 'DELETE',
    });
  },
};
