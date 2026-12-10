/**
 * Centralized route configuration for GrowSnap
 * All application routes are defined and managed here
 */

// Public Routes
export const PUBLIC_ROUTES = {
  HOME: "/",
  SIGNIN: "/signin",
  SIGNUP: "/signup",
  PRIVACY: "/privacy-policy",
  TERMS: "/terms-and-conditions",
  BLOG: "/blog",
  BLOG_DETAIL: (slug) => `/blog/${slug}`,
  FRONT: "/Front",
};

// Profile Routes (Public)
export const PROFILE_ROUTES = {
  PUBLIC_PROFILE: (slug) => `/${slug}`,
  PUBLIC_PROFILE_WITH_NAME: (slug, name) => `/profile/${slug}/${name}`,
  DEMO_PROFILE: "/profile/demo",
  LEGACY_PROFILE: (slug) => `/p/${slug}`,
};

// Dashboard Routes (Protected)
export const DASHBOARD_ROUTES = {
  DASHBOARD: "/dashboard",
  OVERVIEW: "/dashboard/components/overview",
};

// Auth Routes
export const AUTH_ROUTES = {
  GOOGLE_CALLBACK: "/auth/google/callback",
  GOOGLE_SIGNIN_CALLBACK: "/api/auth/google/callback",
};

// Account Routes
export const ACCOUNT_ROUTES = {
  ACCOUNT_SELECTOR: "/account-selector",
};

// API Routes
export const API_ROUTES = {
  INTERACTIONS: "/api/profiles/interactions",
  GOOGLE_CALLBACK: "/api/auth/google/callback",
  WEBSITE_BLOGS: "/api/website/blogs",
  WEBSITE_BLOG_DETAIL: (slug) => `/api/website/blogs/${slug}`,
};

// Route Groups
export const ROUTE_GROUPS = {
  PUBLIC: Object.values(PUBLIC_ROUTES).filter((r) => typeof r === "string"),
  PROTECTED: Object.values(DASHBOARD_ROUTES).filter(
    (r) => typeof r === "string",
  ),
  PROFILE: [PROFILE_ROUTES.DEMO_PROFILE, PROFILE_ROUTES.LEGACY_PROFILE("*")],
};

/**
 * Get all routes for middleware protection
 * @returns {string[]} Array of protected route patterns
 */
export const getProtectedRoutes = () => [
  DASHBOARD_ROUTES.DASHBOARD,
  DASHBOARD_ROUTES.OVERVIEW,
];

/**
 * Get all public routes
 * @returns {string[]} Array of public routes
 */
export const getPublicRoutes = () => [
  PUBLIC_ROUTES.HOME,
  PUBLIC_ROUTES.SIGNIN,
  PUBLIC_ROUTES.SIGNUP,
  PUBLIC_ROUTES.PRIVACY,
  PUBLIC_ROUTES.TERMS,
  PUBLIC_ROUTES.BLOG,
  PUBLIC_ROUTES.FRONT,
];

/**
 * Check if a route is protected
 * @param {string} pathname - The pathname to check
 * @returns {boolean} True if route is protected
 */
export const isProtectedRoute = (pathname) => {
  const protectedRoutes = getProtectedRoutes();
  return protectedRoutes.some((route) => pathname.startsWith(route));
};

/**
 * Check if a route is a profile route
 * @param {string} pathname - The pathname to check
 * @returns {boolean} True if route is a profile route
 */
export const isProfileRoute = (pathname) => {
  return pathname.startsWith("/profile") || pathname.startsWith("/p/");
};

export default {
  PUBLIC_ROUTES,
  PROFILE_ROUTES,
  DASHBOARD_ROUTES,
  AUTH_ROUTES,
  ACCOUNT_ROUTES,
  API_ROUTES,
  ROUTE_GROUPS,
  getProtectedRoutes,
  getPublicRoutes,
  isProtectedRoute,
  isProfileRoute,
};
