'use client';

import React from 'react';

const SkeletonBlock = ({ className }) => (
  <div className={`animate-pulse bg-slate-700 rounded-xl ${className}`} />
);

export default function HowItWorksSection({ steps, stepsLoading }) {
  return (
    <section id="how-it-works" className="py-12 md:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4">

        {stepsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
            {[1,2,3].map(i => (
              <div key={i} className="flex flex-col items-center gap-3 md:gap-4">
                <SkeletonBlock className="w-16 h-16 md:w-20 md:h-20 rounded-full" />
                <SkeletonBlock className="h-5 w-32 md:h-6 md:w-40" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
            {steps.map(item => (
              <div key={item.id} className="text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-indigo-600 rounded-full flex items-center justify-center text-xl md:text-2xl font-bold mx-auto mb-4 md:mb-8">
                  {String(item.step).padStart(2, '0')}
                </div>

                <h3 className="text-base md:text-xl lg:text-2xl font-bold mb-2 md:mb-4">
                  {item.title}
                </h3>

                <p className="text-slate-400 text-sm md:text-base">
                  {item.short_description}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}