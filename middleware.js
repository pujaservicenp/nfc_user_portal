import { NextResponse } from 'next/server';

const PUBLIC_ROUTES = ['/', '/signup', '/contact'];
const AUTH_ROUTES = ['/signin', '/login'];
const PROTECTED_ROUTES = ['/dashboard'];

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Canonicalize legacy public profile links.
  if (pathname.startsWith('/p/')) {
    const nextUrl = request.nextUrl.clone();
    nextUrl.pathname = pathname.replace(/^\/p\//, '/profile/');
    // Rewrite avoids an extra network round-trip for NFC links using /p/*.
    return NextResponse.rewrite(nextUrl);
  }

  // Canonicalize legacy profile URLs like /profile/6/karun -> /profile/karun
  const legacyProfileMatch = pathname.match(/^\/profile\/\d+\/([^/]+)$/);
  if (legacyProfileMatch) {
    const nextUrl = request.nextUrl.clone();
    nextUrl.pathname = `/profile/${legacyProfileMatch[1]}`;
    return NextResponse.redirect(nextUrl);
  }

  const token =
    request.cookies.get('access_token')?.value ||
    request.headers.get('authorization')?.replace('Bearer ', '');

  const isAuthRoute = AUTH_ROUTES.some(route => pathname.startsWith(route));
  const isProtectedRoute = PROTECTED_ROUTES.some(route => pathname.startsWith(route));

  // If logged in and trying to access signin/login → redirect to dashboard
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // If not logged in and trying to access protected route → redirect to signin
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/signin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/signin', '/login', '/dashboard/:path*', '/p/:path*', '/profile/:path*'],
};
