'use client';

import React from 'react';
import Link from 'next/link';
import {
  Smartphone,
  Shield,
  Zap,
  Star,
  Globe,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';

import {
  useGetWebsiteHero,
  useGetWebsiteFeatures,
  useGetWebsiteHowItWorks,
  useGetWebsitePricingPlans
} from '@/src/api/profile';

import LandingPage from './Front/page';

const IMAGE_BASE = 'https://growsnapapi.walkershive.com.np/';

const FEATURE_ICONS = [Smartphone, Shield, Zap, Star, Globe];


const SkeletonBlock = ({ className }) => (
  <div className={`animate-pulse bg-slate-200 rounded-xl ${className}`} />
);

export default function page() {

  return (
    <LandingPage />
  );
}