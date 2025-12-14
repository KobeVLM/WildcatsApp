import { apiFetch } from './api.config';

// Claims Service
export const claimsService = {
  // Submit a claim
  async create(data) {
    return apiFetch('/claims', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Get all claims for current user's items (item owner)
  async getClaimsForMyItems() {
    return apiFetch('/claims/for-my-items');
  },

  // Get claims made by current user (claimant)
  async getMyClaims() {
    return apiFetch('/claims/my-claims');
  },

  // Get claim by ID
  async getById(id) {
    return apiFetch(`/claims/${id}`);
  },

  // Update claim status (item owner only)
  async updateStatus(id, status) {
    return apiFetch(`/claims/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },
};
