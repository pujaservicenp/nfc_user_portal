'use client';

import React from 'react';
import Link from 'next/link';
import Image from '@/src/components/ProfileImage';
import { useGetWebsiteSiteSettings } from '@/src/api/profile';
import brandLogo from '@/assets/logo.png';

import { websiteImage } from '@/src/utils/websiteImage';


export default function Footer() {
  const { siteSettings } = useGetWebsiteSiteSettings();
    const logoUrl = siteSettings?.site_logo ? websiteImage(siteSettings.site_logo) : null;
    const brandLogoSrc = logoUrl || brandLogo.src;


  return (
    <footer className="py-8 md:py-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">

          <div className="flex items-center gap-2">
            <Image
              src={brandLogoSrc}
              alt={siteSettings?.site_name || 'GrowSnap'}
              width={200}
              height={56}
              className="h-10 md:h-12 lg:h-14 w-auto object-contain"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:gap-6 lg:gap-8 text-sm text-slate-500">
            <Link href="/privacy-policy" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-indigo-600 transition-colors">Terms of Service</Link>
            <a href="#blog" className="hover:text-indigo-600 transition-colors">Blog</a>
          </div>

          <p className="text-xs md:text-sm text-slate-400 text-center md:text-right">
            {siteSettings?.footer_text || `© ${new Date().getFullYear()} GrowSnap. All rights reserved.`}
          </p>

        </div>
      </div>
    </footer>
  );
}