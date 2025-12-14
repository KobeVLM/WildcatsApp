import { apiFetch } from './api.config';

// Admin Service (admin only endpoints)
export const adminService = {
  // Get dashboard statistics
  async getStats() {
    return apiFetch('/admin/stats');
  },

  // Get all pending items
  async getPendingItems() {
    return apiFetch('/admin/items/pending');
  },

  // Approve item
  async approveItem(id) {
    return apiFetch(`/admin/items/${id}/approve`, {
      method: 'PUT',
    });
  },

  // Reject item
  async rejectItem(id, reason) {
    return apiFetch(`/admin/items/${id}/reject`, {
      method: 'PUT',
      body: JSON.stringify({ reason }),
    });
  },

  // Delete item
  async deleteItem(id) {
    return apiFetch(`/admin/items/${id}`, {
      method: 'DELETE',
    });
  },

  // Get all users
  async getUsers() {
    return apiFetch('/admin/users');
  },

  // Update user role
  async updateUserRole(userId, role) {
    return apiFetch(`/admin/users/${userId}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    });
  },

  // Deactivate user
  async deactivateUser(userId) {
    return apiFetch(`/admin/users/${userId}/deactivate`, {
      method: 'PUT',
    });
  },

  // Activate user
  async activateUser(userId) {
    return apiFetch(`/admin/users/${userId}/activate`, {
      method: 'PUT',
    });
  },
};
