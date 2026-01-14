import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Recommendations
export const getRecommendations = async ({ mood, activity, energy, discovery }) => {
  const response = await api.post('/recommendations', {
    mood,
    activity,
    energy,
    discovery,
  });
  return response.data;
};

// Favorites
export const getFavorites = async () => {
  const response = await api.get('/favorites');
  return response.data;
};

export const addFavorite = async (track) => {
  const response = await api.post('/favorites', track);
  return response.data;
};

export const removeFavorite = async (trackId) => {
  const response = await api.delete(`/favorites/${trackId}`);
  return response.data;
};

// Mood History
export const getMoodHistory = async () => {
  const response = await api.get('/mood-history');
  return response.data;
};

// Stats
export const getStats = async () => {
  const response = await api.get('/stats');
  return response.data;
};

export default api;
