'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const SkeletonBlock = ({ className }) => (
  <div className={`animate-pulse bg-slate-200 rounded-xl ${className}`} />
);

export default function PricingSection({ pricingPlans, pricingLoading }) {
  return (
    <section id="pricing" className="py-12 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">

        {pricingLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[1,2,3].map(i => (
              <SkeletonBlock key={i} className="h-96 md:h-[500px] rounded-2xl md:rounded-[40px]" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">

            {pricingPlans.map(plan => (
              <div
                key={plan.id}
                className="bg-white p-6 md:p-8 lg:p-10 rounded-2xl md:rounded-[40px] border border-slate-200"
              >

                <h3 className="text-lg md:text-xl font-bold mb-2">
                  {plan.title}
                </h3>

                <div className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 md:mb-8">
                  {plan.rate}
                </div>

                <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10">
                  {plan.features.map(f => (
                    <li key={f.id} className="flex items-start gap-2 text-xs md:text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                      <span>{f.feature_text}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.button_url}
                  className="block w-full py-3 md:py-4 rounded-xl md:rounded-2xl font-bold bg-slate-900 text-white text-center text-sm md:text-base hover:bg-slate-800 transition-all"
                >
                  {plan.button_text}
                </a>

              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}