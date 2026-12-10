import axios from 'axios';
import { API_BASE } from '../config/api';


const getToken = () => {
  if (typeof window === 'undefined') return null;

  // Check localStorage
  const lsToken = localStorage.getItem('access_token');
  if (lsToken) return lsToken;

  // Parse cookie directly
  const match = document.cookie
    .split('; ')
    .find(row => row.startsWith('access_token='));
  
  if (match) {
    const token = decodeURIComponent(match.split('=')[1]);
    // Sync to localStorage for future calls
    localStorage.setItem('access_token', token);
    return token;
  }

  return null;
};

export const axiosInstance = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      // Sync back to localStorage if it was missing
      if (!localStorage.getItem('access_token')) {
        localStorage.setItem('access_token', token);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const fetcher = (url) => axiosInstance.get(url).then(res => res.data);

export const publicFetcher = (url) => {
  return fetch(`${API_BASE}/${url}`, { cache: 'no-store' })
    .then(res => res.json())
    .then(res => res.data || res);
};

export const publicProfileFetcher = async (url) => {
  const response = await fetch(`${API_BASE}/${url}`, { cache: 'no-store' });
  if (!response.ok) {
    const error = new Error('The public profile is unavailable.');
    error.status = response.status;
    throw error;
  }
  const data = await response.json();
  return data.data || data;
};
