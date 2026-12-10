'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { websiteImage } from '@/src/utils/websiteImage';
const FALLBACK_IMAGE = 'https://growsnapapi.walkershive.com.np/storage/website/heroSection/01KKRKAH4W3JDPNFPY0KZVYZ5A.jpg';

const SkeletonBlock = ({ className }) => (
  <div className={`animate-pulse bg-slate-200 rounded-xl ${className}`} />
);

export default function HeroSection({ hero, isLoading }) {
  const heroImage = hero?.featured_image
    ? websiteImage(hero.featured_image)
    : FALLBACK_IMAGE;

    

  return (
    <section className="pt-20 pb-8 md:pt-32 md:pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          {isLoading ? (
            <div className="space-y-4 flex flex-col items-center md:space-y-6">
              <SkeletonBlock className="h-5 w-40 md:h-6 md:w-48" />
              <SkeletonBlock className="h-16 w-full md:h-20 md:w-3/4" />
              <SkeletonBlock className="h-5 w-2/3 md:h-6 md:w-2/4" />
              <SkeletonBlock className="h-10 w-56 md:h-12 md:w-64" />
            </div>
          ) : (
            <div className="text-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold uppercase tracking-wider mb-4 md:mb-6">
                {hero?.sub_title}
              </span>
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6 md:mb-8 leading-[1.1]">
                {hero?.title}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-8 md:mb-10 leading-relaxed">
                {hero?.short_description}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <a href={hero?.button_url_1} className="w-full sm:w-auto bg-slate-900 text-white px-6 sm:px-8 py-3 md:py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all group">
                  {hero?.button_title_1}
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <Link href="/profile/demo" className="w-full sm:w-auto bg-white border border-slate-200 text-slate-600 px-6 sm:px-8 py-3 md:py-4 rounded-2xl font-semibold hover:bg-slate-50 transition-all">
                  {hero?.button_title_2}
                </Link>
              </div>
            </div>
          )}
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.8 }} className="mt-8 md:mt-16 lg:mt-20 relative">
          <div className="absolute inset-0 bg-indigo-600/5 blur-3xl rounded-full -z-10" />
          {isLoading ? (
            <SkeletonBlock className="w-full h-64 md:h-96 lg:h-[500px] rounded-2xl md:rounded-3xl" />
          ) : (
            <img
              src={heroImage}
              alt="GrowSnap Dashboard"
              className="rounded-2xl md:rounded-3xl shadow-2xl border border-slate-200 mx-auto w-full h-auto max-h-96 md:max-h-[500px] object-cover"
              onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}