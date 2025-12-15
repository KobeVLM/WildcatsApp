import api from './api';

const authService = {
  async register(data) {
    return api.post('/auth/register', data);
  },

  async login(data) {
    const response = await api.post('/auth/login', data);
    if (response.token) {
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('user', JSON.stringify({
        email: response.email,
        name: response.name,
        role: response.role,
      }));
    }
    return response;
  },

  logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  isAuthenticated() {
    return !!localStorage.getItem('authToken');
  },

  async getProfile() {
    return api.get('/users/profile');
  },

  async updateProfile(data) {
    return api.put('/users/profile', data);
  },

  async changePassword(data) {
    return api.put('/users/change-password', data);
  },

  async deleteAccount() {
    return api.delete('/users/account');
  },
};

export default authService;
