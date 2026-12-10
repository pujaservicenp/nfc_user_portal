"use client";

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import BlogDetailView from '@/app/Front/components/BlogDetailView';
import { getBlogBySlug, getRelatedBlogs } from '@/app/Front/components/blogData';
import { useGetWebsiteBlogBySlug, useGetWebsiteBlogs } from '@/lib/api';
import Navigation from '@/app/Front/components/Navbar';
import Footer from '@/app/Front/components/Footer';

const resolveSlug = (blog) => blog?.slug || blog?.blog_slug || blog?.url_slug || null;

export default function BlogDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';

  const { blog: fetchedBlog, isLoading } = useGetWebsiteBlogBySlug(slug);
  const { blogs: fetchedBlogs } = useGetWebsiteBlogs();

  const blog = fetchedBlog || getBlogBySlug(slug);
  const relatedPosts = fetchedBlogs.length > 0
    ? fetchedBlogs
        .filter((item) => resolveSlug(item) && resolveSlug(item) !== slug)
        .slice(0, 3)
        .map((item, index) => ({
          id: item.id || resolveSlug(item) || index + 1,
          slug: resolveSlug(item),
          title: item.title || item.name || 'Untitled',
          category: item.category || item.type || 'Insights',
        }))
    : getRelatedBlogs(slug, 3);

  if (!slug) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <Navigation />
        <section className="py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-slate-600">Loading article...</p>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  if (!isLoading && !blog) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <Navigation />
        <section className="py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-3">Blog Not Found</h1>
            <p className="text-slate-600 mb-6">This article may have been removed or the link is invalid.</p>
            <Link href="/blog" className="inline-flex items-center text-sm font-bold text-indigo-700 hover:text-indigo-800">
              Back to all blogs
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navigation />
      <BlogDetailView blog={blog} relatedPosts={relatedPosts} />
      <Footer />
    </div>
  );
}
