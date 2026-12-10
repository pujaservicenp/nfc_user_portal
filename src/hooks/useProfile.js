/**
 * Custom hook for profile-related logic
 * Handles profile data fetching and state management
 */

import { useState, useCallback } from 'react';
import { useGetProfileData, useUpdateProfile } from '@/src/api/profile';

export const useProfile = () => {
  const { profileData, error: fetchError, isLoading, mutate } = useGetProfileData();
  const { updateProfile, isMutating: isUpdating, error: updateError } = useUpdateProfile();
  const [localError, setLocalError] = useState(null);

  const handleUpdateProfile = useCallback(async (updates) => {
    try {
      setLocalError(null);
      const result = await updateProfile(updates);
      if (result.success) {
        mutate(); // Revalidate data
      }
      return result;
    } catch (error) {
      setLocalError(error?.message || 'Failed to update profile');
      throw error;
    }
  }, [updateProfile, mutate]);

  const getProfileField = useCallback((fieldName) => {
    return profileData?.[fieldName] || null;
  }, [profileData]);

  return {
    profile: profileData,
    isLoading,
    isUpdating,
    error: localError || fetchError || updateError,
    fetchError,
    updateError,
    updateProfile: handleUpdateProfile,
    revalidate: mutate,
    getProfileField,
    hasProfile: !!profileData,
    profileId: profileData?.id,
    profileEmail: profileData?.email,
    profileName: profileData?.name,
  };
};

export default useProfile;
