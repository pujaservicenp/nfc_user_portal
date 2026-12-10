"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "@/src/components/ProfileImage";
import { Menu, X } from "lucide-react";
import { useGetWebsiteSiteSettings } from "@/src/api/profile";
import brandLogo from "@/assets/logo.png";

import { websiteImage } from "@/src/utils/websiteImage";

export default function Navbar() {
  const { siteSettings } = useGetWebsiteSiteSettings();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const logoUrl = siteSettings?.site_logo
    ? websiteImage(siteSettings.site_logo)
    : null;
  const brandLogoSrc = logoUrl || brandLogo.src;

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
        <Link href="/Front" className="flex items-center gap-2">
          <Image
            src={brandLogoSrc}
            alt={siteSettings?.site_name || "GrowSnap"}
            width={220}
            height={62}
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link
            href="/Front#features"
            className="hover:text-indigo-600 transition-colors"
          >
            Features
          </Link>
          <Link
            href="/Front#how-it-works"
            className="hover:text-indigo-600 transition-colors"
          >
            How it Works
          </Link>
          <Link
            href="/Front#pricing"
            className="hover:text-indigo-600 transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/Front#blog"
            className="hover:text-indigo-600 transition-colors"
          >
            Blog
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

          {/* Desktop Auth Links */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/signin"
              className="text-sm font-medium text-slate-600 hover:text-indigo-600 py-2 px-3"
            >
              Login
            </Link>
            {/* <Link
              href="/signup"
              className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition-all shadow-sm"
            >
              {siteSettings?.cta_button_text || "Get Started"}
            </Link> */}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-b border-slate-100">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/Front#features"
              className="block py-2 px-3 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/Front#how-it-works"
              className="block py-2 px-3 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              How it Works
            </Link>
            <Link
              href="/Front#pricing"
              className="block py-2 px-3 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/Front#blog"
              className="block py-2 px-3 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <div className="pt-3 border-t border-slate-100 space-y-3">
              <Link
                href="/signin"
                className="block py-2 px-3 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login
              </Link>
              {/* <Link
                href="/signup"
                className="block bg-indigo-600 text-white px-4 py-3 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-all shadow-sm text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {siteSettings?.cta_button_text || "Get Started"}
              </Link> */}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
