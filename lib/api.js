/**
 * Re-export all API hooks from app/api/api.js for cleaner imports
 * This allows using @/lib/api instead of @/app/api/api in components
 */

// Re-export all hooks from app/api/api.js
export * from '@/src/api/profile';
export * from '@/src/api/availability';

// Import specific hooks that need aliasing
import { useGetProfileDataById } from '@/src/api/profile';

/**
 * Alias for useGetProfileDataById with a more semantic name for public profiles
 * @param {string|number} profileId - The profile ID
 * @returns {object} { profile, isLoading, error }
 */
export const usePublicProfile = (profileId) => {
  const { profileData, isLoading, error } = useGetProfileDataById(profileId);
  return {
    profile: profileData,
    isLoading,
    error,
  };
};
