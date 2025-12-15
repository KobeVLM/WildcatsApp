import api from './api';

const adminService = {
  async getStats() {
    return api.get('/admin/stats');
  },

  async getPendingItems() {
    return api.get('/admin/items/pending');
  },

  async approveItem(itemId) {
    return api.put(`/admin/items/${itemId}/approve`);
  },

  async rejectItem(itemId) {
    return api.put(`/admin/items/${itemId}/reject`);
  },

  async deleteItem(itemId) {
    return api.delete(`/admin/items/${itemId}`);
  },

  async getAllUsers() {
    return api.get('/admin/users');
  },

  async suspendUser(userId, reason) {
    return api.put(`/admin/users/${userId}/suspend`, { reason });
  },

  async unsuspendUser(userId) {
    return api.put(`/admin/users/${userId}/unsuspend`);
  },

  async deleteUser(userId) {
    return api.delete(`/admin/users/${userId}`);
  },
};

export default adminService;
