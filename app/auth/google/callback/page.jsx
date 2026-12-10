'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { exchangeGoogleToken } from '@/src/api/auth';

function GoogleCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState('Completing Google sign in...');

  const params = useMemo(() => {
    const token =
      searchParams.get('token') ||
      searchParams.get('id_token') ||
      searchParams.get('google_token') ||
      searchParams.get('credential') ||
      searchParams.get('access_token');

    const code = searchParams.get('code');
    const state = searchParams.get('state');

    return { token, code, state };
  }, [searchParams]);

  useEffect(() => {
    let isMounted = true;

    const completeLogin = async () => {
      if (!params.token && !params.code) {
        if (isMounted) {
          setStatus('Google login failed: missing token from callback.');
        }
        router.replace('/signin?error=google_callback_missing_token');
        return;
      }

      const result = await exchangeGoogleToken(params);

      if (!isMounted) return;

      if (result.success) {
        setStatus('Google sign in successful. Redirecting...');
        router.replace('/dashboard');
        return;
      }

      setStatus(result.error || 'Google sign in failed. Redirecting to sign in...');
      router.replace('/signin?error=google_exchange_failed');
    };

    completeLogin();

    return () => {
      isMounted = false;
    };
  }, [params, router]);

  return (
    <main className="min-h-screen flex items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-2xl font-semibold mb-3">Google Authentication</h1>
        <p className="text-gray-600">{status}</p>
      </div>
    </main>
  );
}

export default function GoogleCallbackPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center px-6 text-center">
          <div>
            <h1 className="text-2xl font-semibold mb-3">Google Authentication</h1>
            <p className="text-gray-600">Completing Google sign in...</p>
          </div>
        </main>
      }
    >
      <GoogleCallbackContent />
    </Suspense>
  );
}
