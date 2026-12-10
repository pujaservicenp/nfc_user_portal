import { NextResponse } from 'next/server';

export async function GET(request) {
	const incomingUrl = new URL(request.url);
	const redirectUrl = new URL('/auth/google/callback', incomingUrl.origin);
	redirectUrl.search = incomingUrl.search;

	return NextResponse.redirect(redirectUrl);
}
