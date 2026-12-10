/**
 * Custom hook for sharing functionality
 * Handles share tracking and social sharing logic
 */

import { useCallback, useState } from 'react';
import { useTrackInteraction } from '@/src/api/interactions';
import { SOCIAL_PLATFORMS } from '@/src/config/constants';

export const useSharing = (profileId) => {
  const { trackInteraction } = useTrackInteraction();
  const [isSharing, setIsSharing] = useState(false);
  const [shareError, setShareError] = useState(null);

  const trackShare = useCallback(async (platform) => {
    try {
      setIsSharing(true);
      setShareError(null);
      await trackInteraction(profileId, 'share', { platform });
      return true;
    } catch (error) {
      console.error('Failed to track share:', error);
      setShareError(error?.message || 'Failed to track share');
      return false;
    } finally {
      setIsSharing(false);
    }
  }, [profileId, trackInteraction]);

  const shareViaEmail = useCallback(async (profileUrl) => {
    const tracked = await trackShare(SOCIAL_PLATFORMS.EMAIL);
    if (!tracked) return false;

    const subject = encodeURIComponent('Check out my profile');
    const body = encodeURIComponent(
      `Hi,\n\nI wanted to share my digital profile with you. Check it out here:\n\n${profileUrl}\n\nBest regards`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    return true;
  }, [trackShare]);

  const shareViaWhatsApp = useCallback(async (profileUrl) => {
    const tracked = await trackShare(SOCIAL_PLATFORMS.WHATSAPP);
    if (!tracked) return false;

    const message = encodeURIComponent(`Check out my profile: ${profileUrl}`);
    window.open(`https://wa.me/?text=${message}`, '_blank');
    return true;
  }, [trackShare]);

  return {
    isSharing,
    shareError,
    trackShare,
    shareViaEmail,
    shareViaWhatsApp,
  };
};

export default useSharing;
