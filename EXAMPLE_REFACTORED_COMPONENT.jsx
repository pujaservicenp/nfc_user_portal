/**
 * Example: Refactored Component Using New Structure
 * Shows how to use routes, constants, hooks, and utilities
 * 
 * This is a template - not an active component
 */

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// ✨ NEW: Centralized imports
import { PUBLIC_ROUTES, DASHBOARD_ROUTES, API_ROUTES } from '@/src/config/routes';
import { VALIDATION, ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/src/config/constants';

// ✨ NEW: Custom hooks for logic
import { useAuth } from '@/src/hooks/useAuth';
import { useProfile } from '@/src/hooks/useProfile';
import { useSharing } from '@/src/hooks/useSharing';

// ✨ NEW: Utility functions
import { validateEmail, validatePassword } from '@/src/utils/validation';
import { formatBlogDate, capitalize } from '@/src/utils/formatting';
import { parseApiError } from '@/src/utils/api-helpers';

/**
 * Example Dashboard Component
 * Demonstrates proper use of routes, hooks, and utilities
 */
export default function DashboardExample() {
  const router = useRouter();
  const { user, isLoggedIn, logout } = useAuth();
  const { profile, isLoading, updateProfile } = useProfile();
  const { shareViaEmail, shareViaWhatsApp } = useSharing(profile?.id);

  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  // Handle profile update
  const handleUpdateProfile = async (updates) => {
    try {
      // ✨ Using utility for validation
      if (!validateEmail(updates.email)) {
        setErrors({ email: 'Invalid email format' });
        return;
      }

      const result = await updateProfile(updates);
      if (result.success) {
        // ✨ Using SUCCESS_MESSAGES constant
        alert(SUCCESS_MESSAGES.PROFILE_UPDATED);
      }
    } catch (error) {
      // ✨ Using utility for error parsing
      const errorMsg = parseApiError(error);
      setErrors({ form: errorMsg });
      alert(ERROR_MESSAGES.GENERIC);
    }
  };

  // Handle sign out
  const handleSignOut = () => {
    logout();
    // ✨ Using PUBLIC_ROUTES constant
    router.push(PUBLIC_ROUTES.SIGNIN);
  };

  // Check authentication
  if (!isLoggedIn) {
    return (
      <div>
        <p>Not logged in.</p>
        {/* ✨ Using PUBLIC_ROUTES for navigation */}
        <Link href={PUBLIC_ROUTES.SIGNIN}>Sign In</Link>
      </div>
    );
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-8">
      <h1>Welcome, {capitalize(user?.name || 'User')}</h1>

      {/* Profile Section */}
      <section className="mb-8">
        <h2>Profile Information</h2>
        <p>Email: {profile?.email}</p>
        <p>Name: {profile?.name}</p>

        <button onClick={() => handleUpdateProfile({ name: 'New Name' })}>
          Update Profile
        </button>
      </section>

      {/* Share Section */}
      <section className="mb-8">
        <h2>Share Profile</h2>
        <button
          onClick={() =>
            shareViaEmail(
              `${window.location.origin}${PUBLIC_ROUTES.HOME}profile/${profile?.slug}`
            )
          }
        >
          Share via Email
        </button>
        <button
          onClick={() =>
            shareViaWhatsApp(
              `${window.location.origin}${PUBLIC_ROUTES.HOME}profile/${profile?.slug}`
            )
          }
        >
          Share via WhatsApp
        </button>
      </section>

      {/* Blog Section Example */}
      <section className="mb-8">
        <h2>Recent Blog Posts</h2>
        {/* ✨ Using formatBlogDate utility */}
        <div>Published on {formatBlogDate('2026-04-12')}</div>
      </section>

      {/* Navigation */}
      <nav className="space-y-2 mb-8">
        <p>Quick Links:</p>
        {/* ✨ Using DASHBOARD_ROUTES constants */}
        <Link href={DASHBOARD_ROUTES.DASHBOARD}>Dashboard</Link>
        <Link href={DASHBOARD_ROUTES.OVERVIEW}>Overview</Link>
      </nav>

      {/* Sign Out */}
      <button onClick={handleSignOut} className="bg-red-500 text-white px-4 py-2 rounded">
        Sign Out
      </button>

      {/* Error Display */}
      {errors.form && <div className="text-red-600 mt-4">{errors.form}</div>}
    </div>
  );
}

/**
 * KEY IMPROVEMENTS:
 * 
 * ✅ Clean imports - All config/hooks/utils organized
 * ✅ No hardcoded routes - Uses constants from src/config/routes.js
 * ✅ No hardcoded strings - Uses constants from src/config/constants.js
 * ✅ Reusable logic - Uses hooks instead of duplicating
 * ✅ Validation utility - Uses formatBlogDate, validateEmail, etc.
 * ✅ Error handling - Uses parseApiError utility
 * ✅ Easy to test - Logic separated into hooks/utils
 * ✅ Easy to maintain - Clear structure and organization
 * 
 * BEFORE (without refactoring):
 * - Routes hardcoded throughout: '/signin', '/dashboard', etc.
 * - Error messages duplicated in multiple files
 * - Validation logic mixed with component code
 * - No reusable hooks for common logic
 * - Difficult to find and update configuration
 * 
 * AFTER (with refactoring):
 * - All routes in one place: src/config/routes.js
 * - All constants in one place: src/config/constants.js
 * - Reusable hooks for common logic: src/hooks/
 * - Utility functions for formatting/validation: src/utils/
 * - Easy to maintain and extend!
 */
