"use client";

import { motion } from "framer-motion";

export default function MetricsCards({ metricsLoading, metricsError, stats, statCardBackgrounds, wavePattern, apiStat }) {
  const allStats = apiStat ? [apiStat, ...stats] : stats;
  const allCardBackgrounds = apiStat
    ? ["linear-gradient(135deg, #5f7cff 0%, #7ea8ff 100%)", ...statCardBackgrounds]
    : statCardBackgrounds;

  const formatTrend = (trend) => {
    if (typeof trend !== "string") return trend;

    const match = trend.match(/^([+-]?)(\d+(?:\.\d+)?)%$/);
    if (!match) return trend;

    const sign = match[1];
    const value = Number(match[2]);
    if (!Number.isFinite(value)) return trend;

    const clamped = Math.min(100, Math.max(0, Math.round(value)));
    return `${sign}${clamped}%`;
  };

  return (
    <div className={`grid grid-cols-1 ${apiStat ? "md:grid-cols-4" : "md:grid-cols-3"} gap-4`}>
      {metricsLoading ? (
        <div className={`text-center py-8 ${apiStat ? "md:col-span-4" : "md:col-span-3"}`}>
          <div className="spinner mx-auto mb-4" />
          <p className="text-sm t-muted">Loading metrics...</p>
        </div>
      ) : metricsError ? (
        <div className={`text-center py-8 ${apiStat ? "md:col-span-4" : "md:col-span-3"}`}>
          <p className="text-sm" style={{ color: "var(--color-error)" }}>Failed to load metrics</p>
        </div>
      ) : (
        allStats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative p-6 rounded-[20px] overflow-hidden group"
            style={{
              background: allCardBackgrounds[i],
              boxShadow: "0 12px 24px rgba(45,65,120,0.16)",
            }}
          >
            <div
              className="absolute inset-0 opacity-100"
              style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)" }}
            />
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-10" style={{ backgroundColor: "#ffffff" }} />
            <div
              className="absolute right-4 bottom-5 h-16 w-44 opacity-45 pointer-events-none"
              style={{
                backgroundImage: wavePattern,
                backgroundRepeat: "no-repeat",
                backgroundSize: "contain",
                backgroundPosition: "center",
              }}
            />
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-5">
                <div
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: "rgba(255,255,255,0.3)", border: "1px solid rgba(255,255,255,0.3)" }}
                >
                  <div style={{ color: "#f8fbff" }}>{stat.icon}</div>
                </div>
                <span
                  className="text-[10px] font-black px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.85)",
                    color: "#3a9d65",
                    border: "1px solid rgba(255,255,255,0.85)",
                  }}
                >
                  {formatTrend(stat.trend)}
                </span>
              </div>
              <p className="text-sm font-semibold mb-2" style={{ color: "rgba(255,255,255,0.92)" }}>
                {stat.label}
              </p>
              <p className="text-5xl font-black tracking-tight leading-none" style={{ color: "#ffffff" }}>
                {stat.value}
              </p>
            </div>
          </motion.div>
        ))
      )}
    </div>
  );
}
