"use client";
import { CheckCircle2, CreditCard, Zap, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function BillingTab({ settings, settingsLoading }) {
  const cardStyle = { backgroundColor: "var(--bg-card)", border: "1px solid var(--border-base)" };
  const innerStyle = { backgroundColor: "var(--bg-hover)", border: "1px solid var(--border-subtle)" };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-[32px] lg:rounded-[40px] p-6 lg:p-10" style={cardStyle}>
      <div className="mb-8 lg:mb-12">
        <h3 className="text-xl lg:text-2xl font-black tracking-tight uppercase mb-2 t-primary">Subscription Management</h3>
        <p className="text-sm t-secondary">Manage your billing and subscription details</p>
      </div>

      {settingsLoading ? (
        <div className="text-center py-16">
          <div className="spinner mx-auto mb-4" style={{ width: "2.5rem", height: "2.5rem", borderWidth: "4px" }} />
          <p className="t-secondary">Loading subscription details...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Plan Card */}
          <div
            className="rounded-[24px] lg:rounded-[32px] p-6 lg:p-8 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)", boxShadow: "0 8px 32px rgba(15,23,42,0.15)" }}
          >
            {/* Decorative circles */}
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-10" style={{ backgroundColor: "#ffffff" }} />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-5" style={{ backgroundColor: "#ffffff" }} />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4 lg:mb-6">
                <div>
                  <div className="flex items-center gap-2 lg:gap-3 mb-2 flex-wrap">
                    <h4 className="text-lg lg:text-2xl font-black uppercase tracking-tight text-white">
                      {settings?.pricing_plan?.title || "Prestige Plan"}
                    </h4>
                    <span
                      className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full"
                      style={{ backgroundColor: "rgba(16,185,129,0.2)", color: "#34d399", border: "1px solid rgba(52,211,153,0.3)" }}
                    >
                      Active
                    </span>
                    {settings?.pricing_plan?.is_featured && (
                      <span
                        className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full"
                        style={{ backgroundColor: "rgba(251,191,36,0.15)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.25)" }}
                      >
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>Premium features and unlimited access</p>
                </div>
                <div
                  className="p-3 rounded-2xl"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  <Zap className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
                {[
                  { label: "Plan Status",  value: "Active" },
                  { label: "Billing Rate", value: settings?.pricing_plan?.rate ? `${settings.pricing_plan.rate}${settings.pricing_plan.rate_period ? `/${settings.pricing_plan.rate_period}` : ""}` : "Monthly" },
                  { label: "Next Billing", value: settings?.updated_at ? new Date(new Date(settings.updated_at).getTime() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "N/A" },
                ].map(({ label, value }) => (
                  <div key={label} className="rounded-2xl p-4 lg:p-5" style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}>
                    <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</p>
                    <p className="text-base lg:text-lg font-bold text-white">{value}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Plan Details */}
          <div className="rounded-[24px] lg:rounded-[32px] p-6 lg:p-8" style={innerStyle}>
            <h4 className="text-base lg:text-lg font-bold mb-4 lg:mb-6 uppercase tracking-wide t-primary">Plan Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
              {[
                { label: "Plan ID",         value: `#${settings?.pricing_plans_id || "N/A"}` },
                { label: "Display Order",   value: settings?.pricing_plan?.display_order || "N/A" },
                { label: "Account Created", value: settings?.created_at ? new Date(settings.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "N/A" },
                { label: "Last Updated",    value: settings?.updated_at  ? new Date(settings.updated_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "N/A" },
              ].map(({ label, value }) => (
                <div key={label} className="p-4 lg:p-5 rounded-2xl" style={{ backgroundColor: "var(--bg-active)", border: "1px solid var(--border-subtle)" }}>
                  <p className="text-xs t-muted uppercase tracking-widest mb-2">{label}</p>
                  <p className="text-sm lg:text-base font-bold t-primary">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Plan Features */}
          {settings?.pricing_plan?.features?.length > 0 && (
            <div className="rounded-[24px] lg:rounded-[32px] p-6 lg:p-8" style={innerStyle}>
              <h4 className="text-base lg:text-lg font-bold mb-4 lg:mb-6 uppercase tracking-wide t-primary">Plan Features</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
                {settings.pricing_plan.features.map((f) => (
                  <div key={f.id} className="flex items-center gap-3 p-3 lg:p-4 rounded-2xl" style={{ backgroundColor: "var(--bg-active)", border: "1px solid var(--border-subtle)" }}>
                    <CheckCircle2 className="w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0" style={{ color: "var(--color-success)" }} />
                    <span className="text-sm font-medium t-secondary">{f.feature_text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}