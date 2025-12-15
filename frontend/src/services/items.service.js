import api from './api';

const itemsService = {
  async getAll(filters = {}) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '' && value !== 'all') {
        params.append(key, value.toString());
      }
    });
    const queryString = params.toString();
    return api.get(queryString ? `/items?${queryString}` : '/items');
  },

  async getById(id) {
    return api.get(`/items/${id}`);
  },

  async create(data) {
    return api.post('/items', data);
  },

  async update(id, data) {
    return api.put(`/items/${id}`, data);
  },

  async delete(id) {
    return api.delete(`/items/${id}`);
  },

  async getMyItems() {
    return api.get('/items/my-reports');
  },

  async uploadImage(file) {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/upload/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default itemsService;
