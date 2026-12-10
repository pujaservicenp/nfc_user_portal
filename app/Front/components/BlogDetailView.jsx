'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Calendar, Clock3 } from 'lucide-react';

export default function BlogDetailView({ blog, relatedPosts = [] }) {
  if (!blog) {
    return (
      <section className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-white py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/Front"
            className="inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:text-indigo-800 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to homepage
          </Link>
          <div className="text-center py-12">
            <p className="text-slate-600">Blog post not found</p>
          </div>
        </div>
      </section>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  const estimateReadTime = (htmlContent) => {
    if (!htmlContent) return '5 min read';
    const text = htmlContent.replace(/<[^>]*>/g, '');
    const wordCount = text.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / 200);
    return `${minutes} min read`;
  };

  const imageSrc = blog.featured_image || blog.coverImage || null;
  const createdAt = blog.created_at || blog.publishedAt || null;
  const htmlDescription = blog.description || blog.htmlDescription || '';
  const contentSections = Array.isArray(blog.content) ? blog.content : [];

  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-white py-20 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/Front"
          className="inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:text-indigo-800 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to homepage
        </Link>

        <article className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          {imageSrc && (
            <div className="relative h-56 sm:h-64 overflow-hidden">
              <img
                src={imageSrc}
                alt={blog.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          )}

          <div className="p-6 sm:p-10">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight mb-4">
              {blog.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500 border-b border-slate-200 py-4 mb-8">
              {createdAt && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {formatDate(createdAt)}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="w-4 h-4" />
                {blog.readTime || estimateReadTime(htmlDescription)}
              </span>
            </div>

            {htmlDescription && (
              <section className="max-w-none text-slate-700 leading-relaxed [&_h1]:text-3xl [&_h1]:font-black [&_h1]:tracking-tight [&_h1]:text-slate-900 [&_h1]:mt-8 [&_h1]:mb-4 [&_h2]:text-2xl [&_h2]:font-black [&_h2]:tracking-tight [&_h2]:text-slate-900 [&_h2]:mt-8 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-black [&_h3]:tracking-tight [&_h3]:text-slate-900 [&_h3]:mt-6 [&_h3]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-5 [&_li]:mb-2 [&_strong]:font-bold [&_a]:text-indigo-600 hover:[&_a]:text-indigo-700">
                <div dangerouslySetInnerHTML={{ __html: htmlDescription }} />
              </section>
            )}

            {!htmlDescription && contentSections.length > 0 && (
              <section className="space-y-8">
                {contentSections.map((section, index) => (
                  <div key={`${section.heading || 'section'}-${index}`}>
                    {section.heading && (
                      <h2 className="text-xl font-black tracking-tight text-slate-900 mb-3">
                        {section.heading}
                      </h2>
                    )}
                    {section.body && (
                      <p className="text-slate-700 leading-relaxed">{section.body}</p>
                    )}
                  </div>
                ))}
              </section>
            )}
          </div>
        </article>

        {relatedPosts && relatedPosts.length > 0 && (
          <div className="mt-10">
            <div className="flex items-end justify-between mb-5">
              <h3 className="text-xl font-black tracking-tight text-slate-900">Related Articles</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedPosts.map((post) => (
                <article
                  key={post.id || post.slug}
                  className="rounded-2xl border border-slate-200 bg-white p-5 hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 mb-2">{post.category || 'Article'}</p>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug mb-3">{post.title}</h4>
                  <Link
                    href={`/blog/${post.slug || ''}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 hover:text-indigo-800"
                  >
                    Read article
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
