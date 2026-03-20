import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const generateVenueProposal = async (userInput) => {
  try {
    const response = await api.post('/api/events/generate', { userInput });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to generate proposal' };
  }
};

export const getEventHistory = async () => {
  try {
    const response = await api.get('/api/events/history');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch history' };
  }
};

export const getEventById = async (id) => {
  try {
    const response = await api.get(`/api/events/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch event' };
  }
};

export default api;
