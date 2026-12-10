'use client';

import { useEffect } from 'react';

export default function TokenSync() {
  useEffect(() => {
    const lsToken = localStorage.getItem('access_token');
    if (!lsToken) {
      const match = document.cookie
        .split('; ')
        .find(row => row.startsWith('access_token='));
      if (match) {
        const token = match.split('=')[1];
        localStorage.setItem('access_token', token);
      }
    }
  }, []);

  return null;
}