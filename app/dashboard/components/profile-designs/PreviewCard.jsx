"use client";

import { motion } from "framer-motion";
import { Check, User } from "lucide-react";

const BUTTON_STYLES = {
  "gradient-primary": "bg-gradient-to-r from-blue-600 to-indigo-600",
  "gradient-dark": "bg-gradient-to-r from-gray-700 to-gray-900",
  "gradient-neon": "bg-gradient-to-r from-pink-500 to-cyan-500",
  "gradient-luxe": "bg-gradient-to-r from-purple-600 to-pink-600",
  "gradient-corporate": "bg-gradient-to-r from-blue-700 to-blue-900",
  "gradient-sunset": "bg-gradient-to-r from-orange-500 to-red-600",
  "gradient-ocean": "bg-gradient-to-r from-cyan-500 to-blue-600",
  "gradient-forest": "bg-gradient-to-r from-green-600 to-emerald-600",
};

export default function PreviewCard({ design, isSelected, onSelect }) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -6, scale: 1.01 }}
      onClick={() => onSelect(design)}
      className="group cursor-pointer text-left focus:outline-none w-full max-w-full"
    >
      <div
        className={`relative rounded-2xl overflow-hidden border-2 transition-all duration-300 max-w-full ${
          isSelected ? "border-indigo-500 shadow-[0_20px_50px_rgba(59,130,246,0.25)]" : "border-slate-200"
        }`}
      >
        <div className={`h-36 sm:h-44 bg-gradient-to-br ${design.preview.bgGradient} p-2 sm:p-3`}>
          <div className={`h-full ${design.preview.cardBg} ${design.preview.cardBorder} border rounded-[20px] sm:rounded-[24px] p-2 sm:p-3 overflow-hidden`}>
            <div className="h-full flex flex-col">
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/70 overflow-hidden ring-2 ring-white/90 shadow-sm flex-shrink-0">
                  {design?.sample?.image ? (
                    <img
                      src={design.sample.image}
                      alt={design.sample.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        const fallback = e.currentTarget.nextSibling;
                        if (fallback) fallback.style.display = "flex";
                      }}
                    />
                  ) : null}
                  <div
                    className="w-full h-full items-center justify-center text-[8px] sm:text-[9px] font-black text-indigo-600 bg-white"
                    style={{ display: design?.sample?.image ? "none" : "flex" }}
                  >
                    <User className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className={`${design.preview.accentColor} text-[10px] sm:text-[11px] font-extrabold truncate leading-none`}>
                    {design.sample.name}
                  </div>
                  <div className={`${design.preview.titleColor || "text-slate-600"} text-[8px] sm:text-[9px] truncate mt-0.5`}>
                    {design.sample.title}
                  </div>
                </div>
              </div>

              <div className="flex-1 rounded-[16px] sm:rounded-[18px] relative overflow-hidden bg-white/30 border border-white/40 min-h-[60px] sm:min-h-[70px]">
                <div className={`absolute inset-x-0 top-0 h-8 sm:h-12 bg-gradient-to-r ${design.preview.bgGradient}`} />
                <div className="absolute inset-x-0 bottom-0 p-1.5 sm:p-2">
                  <div className={`${BUTTON_STYLES[design.preview.buttonStyle]} text-white text-[7px] sm:text-[8px] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full inline-flex items-center justify-center shadow-sm`}>
                    {design.preview.buttonText}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {isSelected && (
          <div className="absolute top-2 right-2 bg-indigo-500 rounded-full p-1">
            <Check className="w-4 h-4 text-white" />
          </div>
        )}
      </div>

      <h4 className="text-xs sm:text-sm font-bold mt-2 sm:mt-3 group-hover:text-indigo-600 transition-colors truncate">
        {design.name}
      </h4>
      <p className="text-[10px] sm:text-xs t-muted line-clamp-2">{design.description}</p>
    </motion.button>
  );
}
