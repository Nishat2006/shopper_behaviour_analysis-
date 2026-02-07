import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getSegments = async () => {
  try {
    const response = await api.get('/api/segments');
    return response.data;
  } catch (error) {
    console.error('Error fetching segments:', error);
    throw error;
  }
};

export const getPersonas = async () => {
  try {
    const response = await api.get('/api/personas');
    return response.data;
  } catch (error) {
    console.error('Error fetching personas:', error);
    throw error;
  }
};

export const getPersonaBySegment = async (segmentName) => {
  try {
    const response = await api.get(`/api/persona/${encodeURIComponent(segmentName)}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching persona:', error);
    throw error;
  }
};

export const getAnalytics = async () => {
  try {
    const response = await api.get('/api/analytics');
    return response.data;
  } catch (error) {
    console.error('Error fetching analytics:', error);
    throw error;
  }
};

export const getAnalyticsBySegment = async (segmentName) => {
  try {
    const response = await api.get(`/api/analytics/${encodeURIComponent(segmentName)}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching analytics:', error);
    throw error;
  }
};

export const getSpendData = async () => {
  try {
    const response = await api.get('/api/spend-data');
    return response.data;
  } catch (error) {
    console.error('Error fetching spend data:', error);
    throw error;
  }
};

export const getLiftData = async () => {
  try {
    const response = await api.get('/api/lift-data');
    return response.data;
  } catch (error) {
    console.error('Error fetching lift data:', error);
    throw error;
  }
};

export const getMerchPlaybook = async () => {
  try {
    const response = await api.get('/api/merch-playbook');
    return response.data;
  } catch (error) {
    console.error('Error fetching merch playbook:', error);
    throw error;
  }
};

export const getDashboardSummary = async () => {
  try {
    const response = await api.get('/api/dashboard-summary');
    return response.data;
  } catch (error) {
    console.error('Error fetching dashboard summary:', error);
    throw error;
  }
};

export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Error checking health:', error);
    throw error;
  }
};
