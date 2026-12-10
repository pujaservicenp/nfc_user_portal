/**
 * Storage utility functions
 * Handles localStorage and sessionStorage operations
 */

import { AUTH_CONFIG, CACHE_KEYS } from '@/src/config/constants';

/**
 * Get token from storage
 */
export const getStorageToken = () => {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(AUTH_CONFIG.TOKEN_KEY);
  } catch (error) {
    console.error('Error getting token from storage:', error);
    return null;
  }
};

/**
 * Set token in storage
 */
export const setStorageToken = (token) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(AUTH_CONFIG.TOKEN_KEY, token);
  } catch (error) {
    console.error('Error setting token in storage:', error);
  }
};

/**
 * Remove token from storage
 */
export const removeStorageToken = () => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(AUTH_CONFIG.TOKEN_KEY);
    localStorage.removeItem(AUTH_CONFIG.REFRESH_TOKEN_KEY);
    localStorage.removeItem(AUTH_CONFIG.USER_KEY);
  } catch (error) {
    console.error('Error removing token from storage:', error);
  }
};

/**
 * Get user data from storage
 */
export const getStorageUser = () => {
  if (typeof window === 'undefined') return null;
  try {
    const user = localStorage.getItem(AUTH_CONFIG.USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error getting user from storage:', error);
    return null;
  }
};

/**
 * Set user data in storage
 */
export const setStorageUser = (user) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(AUTH_CONFIG.USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Error setting user in storage:', error);
  }
};

/**
 * Get cached data
 */
export const getCachedData = (key) => {
  if (typeof window === 'undefined') return null;
  try {
    const cached = localStorage.getItem(key);
    return cached ? JSON.parse(cached) : null;
  } catch (error) {
    console.error(`Error getting cached data for key "${key}":`, error);
    return null;
  }
};

/**
 * Set cached data
 */
export const setCachedData = (key, data, expiryMinutes = null) => {
  if (typeof window === 'undefined') return;
  try {
    const cacheData = {
      data,
      timestamp: Date.now(),
      expiry: expiryMinutes ? Date.now() + expiryMinutes * 60 * 1000 : null,
    };
    localStorage.setItem(key, JSON.stringify(cacheData));
  } catch (error) {
    console.error(`Error setting cached data for key "${key}":`, error);
  }
};

/**
 * Get cached data with expiry check
 */
export const getCachedDataWithExpiry = (key) => {
  const cached = getCachedData(key);
  if (!cached) return null;

  if (cached.expiry && cached.expiry < Date.now()) {
    localStorage.removeItem(key);
    return null;
  }

  return cached.data;
};

/**
 * Clear cache
 */
export const clearCache = (key = null) => {
  if (typeof window === 'undefined') return;
  try {
    if (key) {
      localStorage.removeItem(key);
    } else {
      Object.values(CACHE_KEYS).forEach((k) => {
        if (typeof k === 'string') {
          localStorage.removeItem(k);
        }
      });
    }
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};

export default {
  getStorageToken,
  setStorageToken,
  removeStorageToken,
  getStorageUser,
  setStorageUser,
  getCachedData,
  setCachedData,
  getCachedDataWithExpiry,
  clearCache,
};
