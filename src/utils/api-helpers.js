/**
 * API helper functions
 * Handles common API operations
 */

import { API_CONFIG } from '@/src/config/constants';

/**
 * Parse API error response
 */
export const parseApiError = (error) => {
  if (!error) return 'An unknown error occurred';

  // Handle axios-like error
  if (error.response) {
    const data = error.response.data;
    if (typeof data === 'string') return data;
    if (data?.message) return data.message;
    if (data?.error) return data.error;
    if (data?.errors && typeof data.errors === 'object') {
      return Object.values(data.errors)[0] || 'Validation error';
    }
  }

  // Handle string error
  if (typeof error === 'string') return error;

  // Handle error object
  if (error.message) return error.message;

  return 'An error occurred';
};

/**
 * Build API URL
 */
export const buildApiUrl = (endpoint, params = {}) => {
  const url = new URL(`${API_CONFIG.BASE_URL}${endpoint}`);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      url.searchParams.append(key, value);
    }
  });

  return url.toString();
};

/**
 * Build authorization header
 */
export const buildAuthHeader = (token) => {
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

/**
 * Handle API response
 */
export const handleApiResponse = (response) => {
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

/**
 * Normalize API response
 */
export const normalizeResponse = (response) => {
  return {
    success: response.success || response.status === 'success',
    data: response.data || response,
    message: response.message || response.msg,
    error: response.error || response.message,
  };
};

/**
 * Handle paginated API response
 */
export const handlePaginatedResponse = (response) => {
  const normalized = normalizeResponse(response);
  return {
    ...normalized,
    items: normalized.data?.data || normalized.data || [],
    pagination: normalized.data?.pagination || {
      current_page: 1,
      per_page: 10,
      total: 0,
    },
  };
};

/**
 * Retry API call
 */
export const retryApiCall = async (fn, maxRetries = 3, delay = 1000) => {
  let lastError;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (i < maxRetries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay * Math.pow(2, i)));
      }
    }
  }

  throw lastError;
};

/**
 * Format query params
 */
export const formatQueryParams = (params) => {
  return Object.entries(params)
    .filter(([, value]) => value !== null && value !== undefined && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');
};

export default {
  parseApiError,
  buildApiUrl,
  buildAuthHeader,
  handleApiResponse,
  normalizeResponse,
  handlePaginatedResponse,
  retryApiCall,
  formatQueryParams,
};
