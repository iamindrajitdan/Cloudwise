import axios from 'axios';
import { authService } from './auth-mock'; // Use auth-mock for local dev

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

apiClient.interceptors.request.use((config) => {
  const token = authService.getToken();
  if (token && token !== 'mock-token') {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const api = {
  getCosts: (params) => apiClient.get('/costs', { params }),
  
  getOptimizations: () => apiClient.get('/optimizations'),
  
  getAnomalies: () => apiClient.get('/anomalies'),
  
  getAllocations: (params) => apiClient.get('/allocations', { params }),
  
  estimateCost: (data) => apiClient.post('/estimate', data)
};
