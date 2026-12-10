'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { useGetWebsiteBlogs } from '@/lib/api';
import { DUMMY_BLOGS } from './blogData';

const CARD_IMAGES = [
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
];

const getBlogDateParts = (dateString) => {
  if (!dateString) return { day: '--', month: '---', full: '' };

  try {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) {
      return { day: '--', month: '---', full: dateString };
    }

    const day = String(date.getDate());
    const month = date
      .toLocaleString('en-US', { month: 'short' })
      .toUpperCase();
    const full = date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    return { day, month, full };
  } catch {
    return { day: '--', month: '---', full: dateString };
  }
};

export default function BlogSection() {
  const { blogs: fetchedBlogs } = useGetWebsiteBlogs();
  const blogs = fetchedBlogs.length > 0 ? fetchedBlogs.slice(0, 6) : DUMMY_BLOGS;

  return (
    <section id="blog" className="  bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 sm:gap-6 mb-8 md:mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 mb-3">Insights</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">Latest From The Blog</h2>
            <p className="text-slate-500 mt-3 max-w-2xl">
              Fresh articles, tactical guidance, and practical frameworks to help you grow your professional brand.
            </p>
          </div>
          <Link href="/blog" className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:text-indigo-800">
            View all posts
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {blogs.map((blog, index) => {
            // Handle both API response and dummy data
            const publishDate = blog.created_at || blog.publishedAt;
            const published = getBlogDateParts(publishDate);
            const slug = blog.slug || blog.url_slug;
            const title = blog.title || blog.name || 'Untitled';
            const image = blog.featured_image || blog.coverImage || CARD_IMAGES[index % CARD_IMAGES.length];
            
            // Extract text from HTML description or use excerpt
            const getExcerpt = () => {
              if (blog.excerpt) return blog.excerpt;
              if (blog.description) {
                const text = blog.description.replace(/<[^>]*>/g, '').substring(0, 150);
                return text + (text.length === 150 ? '...' : '');
              }
              return '';
            };
            const excerpt = getExcerpt();

            return (
            <Link key={blog.id} href={`/blog/${slug}`} className="group block">
              <article className="rounded-[28px] border border-slate-200 bg-white overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 h-16 w-14 rounded-md bg-white/95 shadow-md ring-1 ring-black/5 flex flex-col items-center justify-center">
                    <span className="text-xl leading-none font-black text-orange-500">{published.day}</span>
                    <span className="mt-1 text-[11px] leading-none font-bold tracking-[0.12em] text-slate-600">{published.month}</span>
                  </div>
                </div>

                <div className="p-7 pb-5 flex flex-col flex-1">
                  <h3 className="text-xl sm:text-2xl leading-[1.25] font-black tracking-tight text-slate-900 mb-3">
                    {title}
                  </h3>
                  <p
                    className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6"
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {excerpt}
                  </p>

                  <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-auto">
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <Calendar className="w-4 h-4 text-indigo-600" />
                      <span className="font-medium">{published.full}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-base sm:text-lg font-extrabold text-indigo-700 group-hover:text-indigo-800 transition-colors">
                        Read Article
                      </span>
                      <span className="w-12 h-12 rounded-full bg-slate-100 text-indigo-700 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                        <ArrowRight className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          )})}
        </div>
      </div>
    </section>
  );
}
