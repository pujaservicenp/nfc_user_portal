import { NextResponse } from 'next/server';
import { fetchWebsiteBlogs } from '@/lib/websiteBlogs';

export async function GET() {
  try {
    const blogs = await fetchWebsiteBlogs();
    return NextResponse.json({ data: blogs });
  } catch {
    return NextResponse.json({ data: [], message: 'Failed to load blogs' }, { status: 500 });
  }
}
