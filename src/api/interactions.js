import { useCallback, useRef } from 'react';
import { useTheme } from '@/app/context/ThemeContext';

export const useTrackInteraction = () => {
  const { token } = useTheme();
  const recentInteractionsRef = useRef(new Map());

  const trackInteraction = useCallback(
    (profileId, interactionType) => {
      if (!profileId || !interactionType) {
        if (typeof window !== 'undefined') {
          console.warn('Missing profileId or interactionType for tracking');
        }
        return;
      }

      const dedupeKey = `${profileId}:${interactionType}`;
      const now = Date.now();
      const lastSentAt = recentInteractionsRef.current.get(dedupeKey) || 0;
      if (now - lastSentAt < 750) return;
      recentInteractionsRef.current.set(dedupeKey, now);

      const payload = JSON.stringify({ profileId, interactionType });

      // Send with fetch when token exists (Beacon cannot set Authorization header)
      if (token) {
        fetch('/api/profiles/interactions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: payload,
          keepalive: true,
          cache: 'no-store',
        }).catch(() => {});
        return;
      }

      // Use Beacon API for anonymous/public taps.
      if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
        const sent = navigator.sendBeacon(
          '/api/profiles/interactions',
          new Blob([payload], { type: 'application/json' })
        );

        if (sent) return;
      }

      // Fallback when Beacon is unavailable or queue is full.
      fetch('/api/profiles/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
        cache: 'no-store',
      }).catch(() => {});
    },
    [token]
  );

  return { trackInteraction };
};
