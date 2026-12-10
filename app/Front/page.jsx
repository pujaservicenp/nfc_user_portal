'use client';

import React from 'react';
import {
  useGetWebsiteHero,
  useGetWebsiteFeatures,
  useGetWebsiteHowItWorks,
  useGetWebsitePricingPlans,
} from '@/src/api/profile';


import Navigation from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorksSection from './components/HowItWorksSection';
import PricingSection from './components/PricingSection';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';

export default function LandingPage() {
  const { hero, isLoading: heroLoading } = useGetWebsiteHero();
  const { features, isLoading: featuresLoading } = useGetWebsiteFeatures();
  const { steps, isLoading: stepsLoading } = useGetWebsiteHowItWorks();
  const { pricingPlans, isLoading: pricingLoading } = useGetWebsitePricingPlans();

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Navigation />
      <HeroSection hero={hero} isLoading={heroLoading} />
      <FeaturesSection features={features} isLoading={featuresLoading} />
      <HowItWorksSection steps={steps} isLoading={stepsLoading} />
      <PricingSection pricingPlans={pricingPlans} isLoading={pricingLoading} />
      <BlogSection />
      <Footer />
    </div>
  );
}