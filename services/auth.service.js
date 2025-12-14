import { apiFetch } from './api.config';

// Authentication Service
export const authService = {
  // Register new user
  async register(data) {
    return apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Verify OTP
  async verifyOtp(data) {
    const response = await apiFetch('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    // Store token in localStorage
    if (response.token) {
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('userEmail', response.email);
      localStorage.setItem('userName', response.name);
      localStorage.setItem('userRole', response.role);
    }
    
    return response;
  },

  // Resend OTP
  async resendOtp(email) {
    return apiFetch('/auth/resend-otp', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  // Login
  async login(data) {
    const response = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    // Store token and user info
    if (response.token) {
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('userEmail', response.email);
      localStorage.setItem('userName', response.name);
      localStorage.setItem('userRole', response.role);
    }
    
    return response;
  },

  // Logout
  logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userRole');
  },

  // Get current user info from localStorage
  getCurrentUser() {
    const email = localStorage.getItem('userEmail');
    const name = localStorage.getItem('userName');
    const role = localStorage.getItem('userRole');
    
    if (!email || !name || !role) {
      return null;
    }
    
    return {
      email,
      name,
      role: role.toLowerCase(),
    };
  },

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem('authToken');
  },

  // Get current user profile from API
  async getProfile() {
    return apiFetch('/auth/profile');
  },
};
