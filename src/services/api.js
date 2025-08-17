const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

export const apiService = {
  // Upload CSV file
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Upload failed');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Upload error:', error);
      throw error;
    }
  },

  // Get sales by region
  getSalesByRegion: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics/sales-by-region`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching sales by region:', error);
      throw error;
    }
  },

  // Get sales trend
  getSalesTrend: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics/sales-trend`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching sales trend:', error);
      throw error;
    }
  },

  // Get top products
  getTopProducts: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics/top-products`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching top products:', error);
      throw error;
    }
  },

  // Get top representatives
  getTopReps: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics/top-reps`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching top reps:', error);
      throw error;
    }
  },

  // Get all sales data
  getSalesData: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      if (filters.region) queryParams.append('region', filters.region);
      if (filters.product) queryParams.append('product', filters.product);
      if (filters.dateRange) queryParams.append('dateRange', filters.dateRange);
      
      const url = `${API_BASE_URL}/sales${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
      const response = await fetch(url);
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching sales data:', error);
      throw error;
    }
  },
};