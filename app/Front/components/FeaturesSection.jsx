'use client';

import React from 'react';
import { motion } from 'framer-motion';
import '@fortawesome/fontawesome-free/css/all.min.css';

const FEATURE_STYLES = [
  { col: 'md:col-span-8', bg: 'bg-slate-900 text-white', desc: 'text-slate-400', iconBg: 'bg-white/10', iconColor: 'text-white' },
  { col: 'md:col-span-4', bg: 'bg-indigo-600 text-white', desc: 'text-indigo-100', iconBg: 'bg-white/20', iconColor: 'text-white' },
  { col: 'md:col-span-4', bg: 'bg-slate-50 border border-slate-100', desc: 'text-slate-600', iconBg: 'bg-indigo-100', iconColor: 'text-indigo-600' },
  { col: 'md:col-span-8', bg: 'bg-slate-50 border border-slate-100', desc: 'text-slate-600', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600' },
];

const SkeletonBlock = ({ className }) => (
  <div className={`animate-pulse bg-slate-200 rounded-xl ${className}`} />
);

export default function FeaturesSection({ features, featuresLoading }) {
  return (
    <section id="features" className="  bg-white">
      <div className="max-w-7xl mx-auto p-4">
        {featuresLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
            <SkeletonBlock className="md:col-span-8 h-48 md:h-64 rounded-2xl md:rounded-[40px]" />
            <SkeletonBlock className="md:col-span-4 h-48 md:h-64 rounded-2xl md:rounded-[40px]" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
            {features.map((feature, i) => {
              const style = FEATURE_STYLES[i % FEATURE_STYLES.length];

              return (
                <motion.div
                  key={feature.id}
                  whileHover={{ y: -5 }}
                  className={`${style.col} ${style.bg} rounded-2xl md:rounded-[40px] p-6 md:p-8 lg:p-10`}
                >
                  <div className={`w-12 h-12 md:w-14 md:h-14 ${style.iconBg} rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-8`}>
                    <i className={`${feature.icon} text-lg md:text-2xl ${style.iconColor}`} />
                  </div>

                  <h3 className="text-base md:text-xl lg:text-2xl font-bold mb-3 md:mb-4">{feature.title}</h3>

                  <p className={`${style.desc} text-sm md:text-base`}>
                    {feature.short_description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}