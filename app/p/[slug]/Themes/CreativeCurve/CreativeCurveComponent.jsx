"use client";
import ProfileImage from "@/src/components/ProfileImage";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { generateCompactVCFQR } from "@/lib/utils";
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  Calendar,
  X,
  MessageCircle,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import BookingModal from "@/app/components/BookingModal";
import { useGetWebsiteSiteSettings } from "@/src/api/profile";
import { WhatsAppIcon } from "@/lib/icons";
import { CreativeCurveTheme as theme } from "./CreativeCurve";
import { buildWhatsAppHref } from "../validation/whatsapp";
import { ActionTile, SocialIcon } from "../component";

/* ── Left curve: top-left corner, sweeping diagonally down-right ── */
const LeftCurve = () => (
  <svg
    className="absolute inset-0 h-full w-full"
    viewBox="0 0 420 170"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      {/* Dot Pattern */}
      <pattern
        id="dotPattern"
        x="0"
        y="0"
        width="16"
        height="16"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="2" cy="2" r="1.5" fill="#cbd5e1" />
      </pattern>

      {/* Main Blue Gradient */}
      <linearGradient
        id="waveGrad"
        x1="0"
        y1="0"
        x2="300"
        y2="300"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#2c69d1" />
        <stop offset="0.5" stopColor="#3b8ced" />
        <stop offset="1" stopColor="#768aff" />
      </linearGradient>
    </defs>

    <rect x="380" y="80" width="98" height="70" fill="url(#dotPattern)" />
    <defs>
      {/* Main gradient */}
      <linearGradient id="leftGrad" x1="0" y1="0" x2="420" y2="170">
        <stop offset="0%" stopColor="#7c70ff" />
        <stop offset="55%" stopColor="#4111b1" />
        <stop offset="100%" stopColor="#b300ff" />
      </linearGradient>

      {/* Soft overlay highlight */}
      <linearGradient id="leftSoft" x1="0" y1="0" x2="220" y2="140">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
      </linearGradient>
    </defs>

    {/* Main curve */}
    <path
      d="M0 0H250C255 30 255 55 230 80C180 115 115 142 0 170V0Z"
      fill="url(#leftGrad)"
    />

    {/* Light glossy layer */}
    <path d="M0 0H250C210 39 160 80 0 125V100Z  M10 " fill="url(#leftSoft)" />
  </svg>
);

/*
 * ── Right curve: BOTTOM-RIGHT corner of MAIN CARD ──
 * z-0 ensures it stays behind all content
 */
const RightCurve = () => (
  <svg
    className="absolute bottom-[-6px] right-[-6px] z-0 h-[160px] w-[240px]"
    viewBox="0 0 240 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        id="rightGrad"
        x1="240"
        y1="160"
        x2="0"
        y2="0"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#0080ff" />
        <stop offset="0.55" stopColor="#c5e9ff" />
        <stop offset="1" stopColor="#BFEAFF" />
      </linearGradient>
    </defs>

    {/* Main curve shape - starts bottom-right, sweeps up-left */}
    <path
      d="M240 160H0C50 160 90 135 120 110C150 85 180 55 240 25V160Z"
      fill="url(#rightGrad)"
    />

    {/* Subtle white highlight for depth */}
    <path
      d="M240 160H100C130 155 160 140 185 125C205 110 225 90 40 70V160Z"
      fill="white"
      opacity="0.25"
    />
  </svg>
);

const MiddleWave = () => (
  <svg
    className="absolute top-0 right-0 z-0 h-[320px] w-[300px]"
    viewBox="0 0 300 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      {/* Dot Pattern */}
      <pattern
        id="dotPattern"
        x="0"
        y="0"
        width="16"
        height="16"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="2" cy="2" r="1.5" fill="#cbd5e1" />
      </pattern>

      {/* Main Blue Gradient */}
      <linearGradient
        id="waveGrad"
        x1="0"
        y1="0"
        x2="300"
        y2="300"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#2c69d1" />
        <stop offset="0.5" stopColor="#3b8ced" />
        <stop offset="1" stopColor="#768aff" />
      </linearGradient>
    </defs>

    {/* Layer 2: Main Gradient Wave (Inner Curve) - Points Toward Avatar */}
    <path
      d="M0 0 L300 0 L300 280 Q150 320 80 0 Q20 200 0 80 Z"
      fill="url(#waveGrad)"
    />
  </svg>
);

export const CreativeCurveComponent = ({
  name,
  executive_title,
  professional_narrative,
  organization,
  organization_slogan,
  company_logo,
  profile_image,
  phone_number,
  phone_numbers,
  email,
  website_url,
  location_url,
  socialLinks,
  qrValue,
  onAddToContact,
  isSaving,
  availability,
  userId,
  is_promotional,
}) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isBioOpen, setIsBioOpen] = useState(false);
  const { siteSettings } = useGetWebsiteSiteSettings(is_promotional == 1);

  const handleGetOwnCard = () => {
    const whatsappNumber = siteSettings?.whatsapp_number;
    if (!whatsappNumber) {
      alert("WhatsApp number not configured. Please try again later.");
      return;
    }

    const message = "Hello, I would like to create a Digital Profile NFC Card. Please let me know the process and the details required to get started. Thank you.";
    const whatsappLink = buildWhatsAppHref(whatsappNumber, message);
    if (!whatsappLink) {
      alert("WhatsApp number is invalid. Please try again later.");
      return;
    }

    window.open(whatsappLink, "_blank");
  };

  const bioText = String(professional_narrative || "").trim();

  const websiteHref = website_url
    ? website_url.startsWith("http")
      ? website_url
      : `https://${website_url}`
    : null;

  const whatsappHref = (() => {
    return buildWhatsAppHref(phone_number);
  })();

  const resolvedQrValue = useMemo(() => {
    // Extract phone numbers from phone_numbers array where channel is 'phone'
    const phoneNumbersList = (phone_numbers || [])
      .filter((p) => p.channel === "phone")
      .map((p) => p.phone_number);

    return generateCompactVCFQR({
      name,
      phone_numbers: phoneNumbersList,
      email,
      organization,
    });
  }, [name, phone_numbers, email, organization]);

  const availableAppointments = (availability || []).filter(
    (a) => a.status === "available",
  );

  const visibleSocialLinks = (socialLinks || [])
    .map((item) => {
      const rawHref = String(item?.href || item?.value || "").trim();
      if (!rawHref) return null;
      const href = rawHref.startsWith("http") ? rawHref : `https://${rawHref}`;
      return {
        key: item?.key || item?.name || href,
        name: item?.name || "Social",
        icon: item?.icon,
        href,
      };
    })
    .filter(Boolean);

  return (
    <div className={`min-h-[100dvh] w-full ${theme.mainBg} px-0 py-0 sm:px-4 sm:py-4`}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative min-h-[100dvh] w-full overflow-hidden rounded-none bg-white shadow-none sm:mx-auto sm:min-h-0 sm:max-w-[420px] sm:rounded-[34px] sm:shadow-[0_18px_50px_rgba(99,102,241,0.18)]"
      >
        {/* Header section with left curve - z-10 */}
        <div className="relative h-[170px] bg-white z-10">
          {/* Left curve: top-left */}
          <LeftCurve />

          {/* Company logo + name - z-20 */}
          <div className="absolute left-4 top-4 z-20 flex items-start gap-3">
            {company_logo && (
              <ProfileImage
                src={company_logo}
                alt={organization || "Company logo"}
                className="h-12 w-12 rounded-xl bg-white object-cover p-1.5 shadow-sm"
              />
            )
            }
            <div className="pt-1">
              <p className="text-[14px] font-semibold text-[#20204a]">
                {organization}
              </p>
              {organization_slogan && (
                <p className="mt-0.5 max-w-[165px] text-[10px] leading-snug text-slate-800">
                  &quot;{organization_slogan}&quot;
                </p>
              )}
            </div>
          </div>

          {/* Profile avatar — z-20 */}
          <div className="absolute left-1/2 top-[86px] z-20 -translate-x-1/2">
            <div className="relative h-[92px] w-[92px] rounded-full border-[4px] border-white bg-white shadow-[0_8px_20px_rgba(0,0,0,0.14)]">
              {profile_image ? (
                <ProfileImage
                  src={profile_image}
                  alt={name}
                  className="h-full w-full rounded-full object-cover"
                  fallback={<div className="h-full w-full rounded-full bg-slate-200" />}
                />
              ) : (
                <div className="h-full w-full rounded-full bg-slate-200" />
              )}
            </div>
          </div>
        </div>

        {/* <MiddleWave/> */}

        {/* Content section - z-20 */}
        <div className="relative z-20 px-6 pb-6 pt-12 text-center">
          <h1 className="text-[31px] font-extrabold leading-none tracking-tight text-[#3b3ea8]">
            {name}
          </h1>
          <p className="mt-1 text-[17px] font-medium text-[#6f6fdc]">
            {executive_title}
          </p>

          {professional_narrative && (
            <button
              type="button"
              onClick={() => setIsBioOpen(true)}
              className="mt-2 text-xs font-semibold text-violet-700 underline decoration-violet-300 underline-offset-4 transition hover:text-violet-800"
            >
              View Bio
            </button>
          )}


          <div className="mt-5 flex justify-center gap-4">
            <ActionTile
              icon={Phone}
              href={`tel:${phone_number}`}
              disabled={!phone_number}
              label="Call"
              wrapperClassName="flex flex-col items-center gap-1.5"
              linkClassName="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#5d5de6] shadow-[0_3px_10px_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)]"
              iconClassName="h-5 w-5"
              labelClassName="text-[11px] font-medium text-slate-500"
            />
            <ActionTile
              icon={Mail}
              href={`mailto:${email}`}
              disabled={!email}
              label="Email"
              wrapperClassName="flex flex-col items-center gap-1.5"
              linkClassName="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#5d5de6] shadow-[0_3px_10px_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)]"
              iconClassName="h-5 w-5"
              labelClassName="text-[11px] font-medium text-slate-500"
            />
            <ActionTile
              icon={MessageCircle}
              href={whatsappHref}
              disabled={!whatsappHref}
              label="Message"
              wrapperClassName="flex flex-col items-center gap-1.5"
              linkClassName="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#5d5de6] shadow-[0_3px_10px_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)]"
              iconClassName="h-5 w-5"
              labelClassName="text-[11px] font-medium text-slate-500"
            />
            {websiteHref && (
              <ActionTile
                icon={Globe}
                href={websiteHref}
                label="Website"
                wrapperClassName="flex flex-col items-center gap-1.5"
                linkClassName="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#5d5de6] shadow-[0_3px_10px_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)]"
                iconClassName="h-5 w-5"
                labelClassName="text-[11px] font-medium text-slate-500"
              />
            )}
            {location_url && (
              <ActionTile
                icon={MapPin}
                href={location_url}
                label="Location"
                wrapperClassName="flex flex-col items-center gap-1.5"
                linkClassName="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#5d5de6] shadow-[0_3px_10px_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)]"
                iconClassName="h-5 w-5"
                labelClassName="text-[11px] font-medium text-slate-500"
              />
            )}
          </div>

          <div className="mt-7 flex flex-col items-center">
            <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-[0_10px_24px_rgba(0,0,0,0.10)]">
              <QRCodeSVG value={resolvedQrValue} size={118} level="M" />
            </div>
            <button className="mt-[12px] rounded-full bg-gradient-to-r from-[#6f63ff] to-[#c95ef6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(111,99,255,0.35)]">
              Scan to Connect
            </button>
          </div>

          {visibleSocialLinks.length > 0 && (
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {visibleSocialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-[0_4px_14px_rgba(0,0,0,0.12)] ring-1 ring-slate-100 transition hover:-translate-y-0.5"
                >
                  <SocialIcon icon={social.icon} name={social.name} />
                </a>
              ))}
            </div>
          )}

          <button
            onClick={onAddToContact}
            className="mt-6 w-full rounded-full bg-slate-900 py-3 font-semibold text-white shadow-sm transition hover:bg-slate-800"
          >
            {isSaving ? "Saved" : "Save Contact"}
          </button>

          {availableAppointments.length > 0 && (
            <button
              onClick={() => setIsBookingOpen(true)}
              className={`mt-3 flex w-full items-center justify-center gap-2 rounded-full py-3 font-semibold text-white shadow-sm ${theme.accentBg} ${theme.accentText}`}
            >
              <Calendar className="h-5 w-5" />
              Book an appointment
            </button>
          )}
          {is_promotional == 1 && (
            <button
              onClick={handleGetOwnCard}
              className={`mt-3 flex w-full items-center justify-center gap-2 rounded-full py-3 font-semibold bg-[#7C70FF] text-white shadow-sm hover:bg-emerald-500`}
            >
                <MessageCircle className="h-5 w-5" />
              Get your own card
            </button>
          )}
        </div>

        {/* Right curve - z-0 (behind everything) */}
        <RightCurve />
      </motion.div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        userId={userId}
        availability={availability}
        profileName={name}
      />

      {isBioOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close bio modal"
            className="absolute inset-0 bg-slate-900/60"
            onClick={() => setIsBioOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-violet-200 bg-white p-5 text-left text-slate-800 shadow-2xl">
            <div className="mb-3 flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold text-violet-700">
                Professional Bio
              </h3>
              <button
                type="button"
                onClick={() => setIsBioOpen(false)}
                className="rounded-md p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="max-h-[55vh] overflow-y-auto pr-1 text-sm leading-relaxed text-slate-700">
              {bioText || "No professional narrative has been added yet."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreativeCurveComponent;
