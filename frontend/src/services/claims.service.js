import api from './api';

const claimsService = {
  async create(data) {
    return api.post('/claims', data);
  },

  async getMyClaims() {
    return api.get('/claims/my-claims');
  },

  async getClaimsOnMyItems() {
    return api.get('/claims/on-my-items');
  },

  async approve(claimId) {
    return api.put(`/claims/${claimId}/approve`);
  },

  async reject(claimId, reason) {
    return api.put(`/claims/${claimId}/reject`, { reason });
  },

  async markAsReturned(itemId) {
    return api.put(`/claims/items/${itemId}/mark-returned`);
  },
};

export default claimsService;
