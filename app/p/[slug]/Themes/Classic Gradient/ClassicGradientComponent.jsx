"use client";
import ProfileImage from "@/src/components/ProfileImage";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { generateCompactVCFQR } from "@/lib/utils";
import {
  Phone,
  Mail,
  MessageCircle,
  Globe,
  MapPin,
  Calendar,
  X,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import BookingModal from "@/app/components/BookingModal";
import { useGetWebsiteSiteSettings } from "@/src/api/profile";
import { ClassicGradientTheme as theme } from "./ClassicGradient";
import { buildWhatsAppHref } from "../validation/whatsapp";
import { ActionTile, SocialIcon } from "../component";

export const ClassicGradientComponent = ({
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
        className={`min-h-[100dvh] w-full overflow-hidden rounded-none border-0 ${theme.cardBg} ${theme.cardShadow} sm:mx-auto sm:min-h-0 sm:max-w-[420px] sm:rounded-[38px] sm:border ${theme.cardBorder}`}
      >
        <div className="relative">
          {/* BANNER HEADER */}
          <div className="relative h-[260px] overflow-hidden rounded-t-[38px] bg-gradient-to-br from-[#6E44FF] via-[#748BFF] to-[#79B8FF]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_24%,rgba(255,255,255,0.28),transparent_28%),radial-gradient(circle_at_10%_16%,rgba(255,255,255,0.12),transparent_20%)]" />

            <div className="relative z-30 flex items-start gap-4 px-6 pt-6">
              {company_logo && (
                <div className="h-16 w-16 flex-shrink-0 rounded-[18px] bg-white p-2 shadow-[0_10px_24px_rgba(0,0,0,0.14)]">
                  <ProfileImage
                    src={company_logo}
                    alt="Logo"
                    className="h-full w-full object-contain"
                  />
                </div>
              )}

              <div className="pt-1">
                <h2 className="text-[20px] font-extrabold leading-none tracking-tight text-white">
                  {organization}
                </h2>
                {organization_slogan && (
                  <p className="mt-2 max-w-[235px] text-[14px] font-medium leading-snug text-white/90">
                    {organization_slogan}
                  </p>
                )}
              </div>
            </div>
            <svg
              className="absolute top-6 right-2 z-40 h-24 w-24"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <pattern
                  id="dotPatternStandalone"
                  x="0"
                  y="0"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1" fill="#f7f7f7" opacity="0.7" />
                </pattern>
              </defs>
              <rect
                width="100"
                height="100"
                fill="url(#dotPatternStandalone)"
              />
            </svg>

            <svg
              viewBox="0 0 600 220"
              preserveAspectRatio="none"
              className="absolute bottom-0 left-0 z-10 h-[150px] w-full"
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

              <path
                d="M0,112 C100,18 210,26 305,72 C385,112 465,138 600,100 L600,220 L0,220 Z"
                fill="#FFFFFF"
                opacity="0.26"
              />
            </svg>

            <svg
              viewBox="0 0 600 220"
              preserveAspectRatio="none"
              className="absolute bottom-0 left-0 z-20 h-[122px] w-full"
            >
              <path
                d="M0,136 C120,52 230,44 332,88 C404,120 487,156 600,122 L600,220 L0,220 Z"
                fill="#FFFFFF"
                opacity="0.72"
              />
            </svg>

            <svg
              viewBox="0 0 600 220"
              preserveAspectRatio="none"
              className="absolute bottom-0 left-0 z-30 h-[104px] w-full"
            >
              <path
                d="M0,154 C136,96 230,82 332,118 C412,146 492,170 600,142 L600,220 L0,220 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          {/* PROFILE IMAGE CENTERED IN CURVE */}
          <div className="absolute left-1/2 top-[215px] z-40 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="h-32 w-32 overflow-hidden rounded-full border-[6px] border-white bg-white shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                {profile_image ? (
                  <ProfileImage
                    src={profile_image}
                    alt={name}
                    className="h-full w-full object-cover"
                    fallback={<div className="h-full w-full bg-slate-100" />}
                  />
                ) : (
                  <div className="h-full w-full bg-slate-100" />
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="px-8 pt-10 pb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#1E293B]">
            {name}
          </h1>

          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.1em] text-indigo-600">
            {executive_title}
          </p>

          {professional_narrative && (

            <button
              type="button"
              onClick={() => setIsBioOpen(true)}
              className="mt-4 text-xs font-bold text-indigo-600 underline underline-offset-4 hover:text-indigo-800"
            >
              View Professional Bio
            </button>
          )}

          <div className="mt-8 flex justify-center gap-4">
            <ActionTile
              icon={Phone}
              href={`tel:${phone_number}`}
              disabled={!phone_number}
              label="Phone"
              wrapperClassName="flex flex-col items-center gap-1"
              linkClassName={`flex min-h-[40px] w-14 flex-col items-center justify-center gap-1 rounded-xl border ${theme.contactCardBorder} ${theme.contactCardBg} ${theme.accentColor} transition-all duration-200 ${theme.contactCardHover} hover:shadow-md`}
            />
            <ActionTile
              icon={Mail}
              href={`mailto:${email}`}
              disabled={!email}
              label="Mail"
              wrapperClassName="flex flex-col items-center gap-1"
              linkClassName={`flex min-h-[40px] w-14 flex-col items-center justify-center gap-1 rounded-xl border ${theme.contactCardBorder} ${theme.contactCardBg} ${theme.accentColor} transition-all duration-200 ${theme.contactCardHover} hover:shadow-md`}
            />
            <ActionTile
              icon={MessageCircle}
              href={whatsappHref}
              disabled={!whatsappHref}
              label="Message"
              wrapperClassName="flex flex-col items-center gap-1"
              linkClassName={`flex min-h-[40px] w-14 flex-col items-center justify-center gap-1 rounded-xl border ${theme.contactCardBorder} ${theme.contactCardBg} ${theme.accentColor} transition-all duration-200 ${theme.contactCardHover} hover:shadow-md`}
            />
            {websiteHref && (
              <ActionTile
                icon={Globe}
                href={websiteHref}
                label="Website"
                wrapperClassName="flex flex-col items-center gap-1"
                linkClassName={`flex min-h-[40px] w-14 flex-col items-center justify-center gap-1 rounded-xl border ${theme.contactCardBorder} ${theme.contactCardBg} ${theme.accentColor} transition-all duration-200 ${theme.contactCardHover} hover:shadow-md`}
              />
            )}
            {location_url && (
              <ActionTile
                icon={MapPin}
                href={location_url}
                label="Location"
                wrapperClassName="flex flex-col items-center gap-1"
                linkClassName={`flex min-h-[40px] w-14 flex-col items-center justify-center gap-1 rounded-xl border ${theme.contactCardBorder} ${theme.contactCardBg} ${theme.accentColor} transition-all duration-200 ${theme.contactCardHover} hover:shadow-md`}
              />
            )}
          </div>

          <div className="mt-5 flex flex-col items-center">
            <div className="rounded-[32px] border border-slate-50 bg-white p-5 shadow-2xl">
              <QRCodeSVG value={resolvedQrValue} size={150} level="M" />
            </div>
            <span className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Scan to Save Contact
            </span>
          </div>

          {visibleSocialLinks.length > 0 && (
            <div className="mt-5 flex flex-wrap justify-center gap-4">
              {visibleSocialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-md transition-all hover:bg-slate-50"
                >
                  <SocialIcon icon={social.icon} name={social.name} />
                </a>
              ))}
            </div>
          )}

          <div className="mt-5 space-y-4">
            <button
              onClick={onAddToContact}
              className={`mt-1 w-full rounded-full py-3 font-semibold text-white transition ${theme.saveButtonBg} ${theme.saveButtonHover}`}
            >
              {isSaving ? "Saved" : "Save Contact"}
            </button>

            {availableAppointments.length > 0 && (
              <button
                onClick={() => setIsBookingOpen(true)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0F172A] py-3 font-bold text-white transition-all hover:bg-black"
              >
                <Calendar className="h-5 w-5" />
                Book Appointment
              </button>
            )}

            {is_promotional == 1 && (
              <button
                onClick={handleGetOwnCard}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#756EFF] py-3 font-bold text-white transition-all hover:bg-[#756EFF]/90"
              >
                  <MessageCircle className="h-5 w-5" />
                Get your own card
              </button>
            )}
          </div>
        </div>
      </motion.div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        userId={userId}
        availability={availability}
        profileName={name}
      />

      {isBioOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-6">
          <button
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setIsBioOpen(false)}
          />
          <div className="relative z-10 w-full max-w-sm rounded-[40px] bg-white p-10 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900">
                About {name}
              </h3>
              <button
                onClick={() => setIsBioOpen(false)}
                className="rounded-full p-2 hover:bg-slate-100"
              >
                <X className="h-6 w-6 text-slate-400" />
              </button>
            </div>
            <p className="max-h-[40vh] overflow-y-auto text-base leading-relaxed text-slate-600">
              {bioText || "No biography provided."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassicGradientComponent;
