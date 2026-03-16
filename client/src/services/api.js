// ============================================================
// services/api.js — Axios instance with JWT token auto-attach
// ============================================================
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Attach token to every request if it exists in localStorage
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// ---- Auth ----
export const registerUser  = (data)  => API.post('/auth/register', data);
export const loginUser     = (data)  => API.post('/auth/login', data);
export const getMe         = ()      => API.get('/auth/me');

// ---- Trends ----
export const getTrends          = ()          => API.get('/trends');
export const scrapeTrends       = ()          => API.post('/trends/scrape');
export const getPredictions     = ()          => API.get('/trends/predict');
export const getSentiment       = (hashtag)   => API.get(`/trends/sentiment/${hashtag}`);
export const getRecommendations = ()          => API.get('/trends/recommendations');

// ---- Reports ----
export const generateReport = () => API.get('/reports/generate');

export default API;
