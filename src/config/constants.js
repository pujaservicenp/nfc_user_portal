/**
 * Application-wide constants and configuration
 */

// API Configuration
export const API_CONFIG = {
  // Live API: https://nfcapi.smartenrolls.com/api
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://growsnap_api.test/api',
  LEGACY_BASE_URL: 'https://growsnapapi.walkershive.com.np',
  IMAGE_BASE: 'https://growsnapapi.walkershive.com.np/storage/',
  TIMEOUT: 10000,
};

// Authentication
export const AUTH_CONFIG = {
  TOKEN_KEY: 'access_token',
  REFRESH_TOKEN_KEY: 'refresh_token',
  USER_KEY: 'user',
  COOKIE_NAME: 'access_token',
};

// UI/UX Constants
export const UI_CONFIG = {
  MOBILE_BREAKPOINT: 768,
  SIDEBAR_WIDTH: 250,
  NAVBAR_HEIGHT: 96, // h-24 in Tailwind
  ANIMATION_DURATION: 300,
  DEFAULT_TOAST_DURATION: 3000,
};

// Feature Flags
export const FEATURES = {
  SHARE_TRACKING: true,
  ANALYTICS: true,
  SOCIAL_SHARING: true,
  PROFILE_DESIGNS: true,
  NFC_SUPPORT: true,
};

// Validation Rules
export const VALIDATION = {
  PASSWORD: {
    MIN_LENGTH: 8,
    REQUIRE_UPPERCASE: true,
    REQUIRE_LOWERCASE: true,
    REQUIRE_NUMBER: true,
    REQUIRE_SPECIAL: true,
  },
  EMAIL: {
    PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  PHONE: {
    MIN_LENGTH: 10,
    MAX_LENGTH: 15,
  },
  PROFILE_IMAGE: {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  },
};

// Profile Designs
export const PROFILE_DESIGN_THEMES = [
  // 'sophia-wave',
  // 'lucy-diamond',
  // 'kevin-mono',
  // 'bertha-classic',
  // 'professional-wave',
  'classic-gradient',
  'modern-dark',
  'glassmorphism',
  'creative-curve',
];

// Error Messages
export const ERROR_MESSAGES = {
  GENERIC: 'Something went wrong. Please try again.',
  NETWORK: 'Network error. Please check your connection.',
  AUTH_FAILED: 'Authentication failed. Please try again.',
  VALIDATION_ERROR: 'Please fix the errors above.',
  FILE_TOO_LARGE: 'File size should be less than 5MB',
  INVALID_FILE_TYPE: 'Please select a valid file',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN: 'Welcome back!',
  SIGNUP: 'Account created successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  PROFILE_SHARED: 'Profile shared successfully!',
};

// Date/Time Formats
export const DATE_FORMATS = {
  FULL: 'PPpp',
  DATE_ONLY: 'PPP',
  TIME_ONLY: 'p',
  ISO: "yyyy-MM-dd'T'HH:mm:ss",
};

// Social Platforms
export const SOCIAL_PLATFORMS = {
  WHATSAPP: 'whatsapp',
  EMAIL: 'email',
  FACEBOOK: 'facebook',
  LINKEDIN: 'linkedin',
  TWITTER: 'twitter',
  INSTAGRAM: 'instagram',
};

// Cache Keys
export const CACHE_KEYS = {
  PROFILE: 'profile_',
  THEMES: 'themes',
  SETTINGS: 'site_settings',
  BLOGS: 'blogs_',
  BLOG_DETAIL: 'blog_detail_',
};

export default {
  API_CONFIG,
  AUTH_CONFIG,
  UI_CONFIG,
  FEATURES,
  VALIDATION,
  PROFILE_DESIGN_THEMES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  DATE_FORMATS,
  SOCIAL_PLATFORMS,
  CACHE_KEYS,
};
