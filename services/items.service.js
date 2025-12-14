import { apiFetch } from './api.config';

// Items Service
export const itemsService = {
  // Get all items with optional filters
  async getAll(filters) {
    const params = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '' && value !== 'all' && value !== 'All') {
          params.append(key, value.toString());
        }
      });
    }
    
    const queryString = params.toString();
    const endpoint = queryString ? `/items?${queryString}` : '/items';
    
    return apiFetch(endpoint);
  },

  // Get single item by ID
  async getById(id) {
    return apiFetch(`/items/${id}`);
  },

  // Create new item
  async create(data) {
    return apiFetch('/items', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Update item status (admin only)
  async updateStatus(id, status) {
    return apiFetch(`/items/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },

  // Delete item (admin only)
  async delete(id) {
    return apiFetch(`/items/${id}`, {
      method: 'DELETE',
    });
  },

  // Get items reported by current user
  async getMyItems() {
    return apiFetch('/items/my-items');
  },

  // Upload image
  async uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);
    
    // For image upload, we need to override the Content-Type header
    const token = localStorage.getItem('authToken');
    const headers = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8080/api'}/items/upload-image`, {
      method: 'POST',
      headers,
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Failed to upload image');
    }
    
    return response.json();
  },
};
