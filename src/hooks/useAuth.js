/**
 * Custom hook for authentication-related logic
 * Centralizes auth state and methods
 */

import { useContext } from 'react';
import { ThemeContext } from '@/app/context/ThemeContext';

export const useAuth = () => {
  const context = useContext(ThemeContext);
  
  if (!context) {
    throw new Error('useAuth must be used within ThemeProvider');
  }

  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    logout: contextLogout,
  } = context;

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    logout: contextLogout,
    isLoggedIn: !!token && !!user,
    getUserEmail: () => user?.email,
    getUserName: () => user?.name,
    getUserId: () => user?.id,
  };
};

export default useAuth;
