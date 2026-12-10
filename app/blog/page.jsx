import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Clock3 } from 'lucide-react';
import { DUMMY_BLOGS } from '@/app/Front/components/blogData';
import { fetchWebsiteBlogs } from '@/lib/websiteBlogs';
import Navigation from '@/app/Front/components/Navbar';
import Footer from '@/app/Front/components/Footer';

const CARD_IMAGES = [
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
];

export default async function BlogsPage() {
  const fetchedBlogs = await fetchWebsiteBlogs();
  const blogs = fetchedBlogs.length > 0 ? fetchedBlogs : DUMMY_BLOGS;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navigation />
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/Front"
          className="inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:text-indigo-800 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to homepage
        </Link>

        <div className="mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 mb-3">Insights</p>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">All Blog Posts</h1>
          <p className="text-slate-500 mt-4 max-w-2xl">
            Fresh articles, tactical guidance, and practical frameworks to help you grow your professional brand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {blogs.map((blog, index) => (
            <Link
              key={blog.id}
              href={`/blog/${blog.slug}`}
            >
              <article
                className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full cursor-pointer"
              >
                <div className="relative h-40 overflow-hidden p-5 flex items-start justify-between">
                  <img
                    src={blog.coverImage || CARD_IMAGES[index % CARD_IMAGES.length]}
                    alt={blog.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/10" />
                  <span className="relative z-10 px-3 py-1 rounded-full bg-white/80 text-xs font-bold tracking-wide text-slate-700">
                    {blog.category}
                  </span>
                  <ArrowUpRight className="relative z-10 w-5 h-5 text-white drop-shadow" />
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-black tracking-tight text-slate-900 mb-3 leading-tight">{blog.title}</h3>
                  <p className="text-sm text-slate-600 mb-5 leading-relaxed">{blog.excerpt}</p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 mb-5">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="w-3.5 h-3.5" />
                      {blog.readTime}
                    </span>
                    <span>By {blog.author}</span>
                  </div>

                  <div className="inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:text-indigo-800">
                    Read article
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
        </div>
      </section>
      <Footer />
      </div>
  );
}
