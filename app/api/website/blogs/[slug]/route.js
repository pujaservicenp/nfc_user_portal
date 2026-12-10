import { NextResponse } from 'next/server';
import { fetchWebsiteBlogBySlug } from '@/lib/websiteBlogs';

export async function GET(_request, { params }) {
  try {
    const { slug } = await params;
    const blog = await fetchWebsiteBlogBySlug(slug);

    if (!blog) {
      return NextResponse.json({ message: 'Blog not found' }, { status: 404 });
    }

    return NextResponse.json({ data: blog });
  } catch {
    return NextResponse.json({ message: 'Failed to load blog' }, { status: 500 });
  }
}
