/**
 * Export all route configurations and constants
 * Centralized index for easy imports
 */

export * from './routes.js';
export { default as ROUTES } from './routes.js';
export * from './constants.js';
export { default as CONSTANTS } from './constants.js';

// Common imports
export { API_CONFIG, AUTH_CONFIG, UI_CONFIG } from './constants.js';
export {
  PUBLIC_ROUTES,
  DASHBOARD_ROUTES,
  PROFILE_ROUTES,
  AUTH_ROUTES,
  API_ROUTES,
} from './routes.js';
