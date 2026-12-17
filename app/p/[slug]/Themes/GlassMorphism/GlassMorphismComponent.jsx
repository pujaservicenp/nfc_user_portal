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
  MessageCircle,
  X,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import BookingModal from "@/app/components/BookingModal";
import { useGetWebsiteSiteSettings } from "@/src/api/profile";
import { WhatsAppIcon } from "@/lib/icons";
import { GlassmorphismTheme as theme } from "./GlassMorphism";
import { buildWhatsAppHref } from "../validation/whatsapp";
import { ActionTile, SocialIcon } from "../component";

export const GlassmorphismComponent = ({
  name,
  executive_title,
  professional_narrative,
  organization,
  organization_slogan,
  company_logo,
  cover_image,
  profile_image,
  phone_number,
  phone_numbers,
  is_promotional,
  email,
  website_url,
  location_url,
  socialLinks,
  qrValue,
  onAddToContact,
  isSaving,
  availability,
  userId,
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
        className={`min-h-[100dvh] w-full overflow-hidden rounded-none border-0 bg-white/24 backdrop-blur-2xl sm:mx-auto sm:min-h-0 sm:max-w-[390px] sm:rounded-[28px] sm:border ${theme.cardBorder} ${theme.cardShadow}`}
      >
        <div
          className={`relative h-[150px] overflow-visible bg-gradient-to-br ${theme.gradientBg}`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(255,255,255,0.65),transparent_55%)]" />
          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute right-6 top-6 grid grid-cols-5 gap-[6px] opacity-35">
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i} className="h-[3px] w-[3px] rounded-full bg-white" />
            ))}
          </div>

          {cover_image && <><ProfileImage src={cover_image} alt="" className="absolute inset-0 h-full w-full object-cover" /><div className="pointer-events-none absolute inset-0 bg-white/20" /></>}

          {company_logo && (
            <div className="absolute left-4 top-4 z-20">
              <ProfileImage
                src={company_logo}
                alt={organization || "Company logo"}
                className="h-10 w-10 rounded-xl border border-white/65 bg-white/70 p-1 shadow"
              />
            </div>
          )}

          <div className="absolute left-16 right-5 top-4 z-20 text-slate-900">
            <p className="text-base font-semibold leading-none drop-shadow-[0_1px_2px_rgba(255,255,255,0.35)]">
              {organization}
            </p>
            {organization_slogan && (
              <p className="mt-1 text-[12px] leading-snug text-white/90">
                &quot;{organization_slogan}&quot;
              </p>
            )}
          </div>

          <div className="absolute left-1/2 top-[105px] z-30 -translate-x-1/2">
            <div className="relative h-28 w-28 overflow-hidden rounded-full border-[4px] border-white/70 bg-white/35 shadow-[0_10px_30px_rgba(79,70,229,0.35)] backdrop-blur-md">
              {profile_image ? (
                <ProfileImage
                  src={profile_image}
                  alt={name || "Profile"}
                  className="h-full w-full object-cover"
                  fallback={<div className="h-full w-full bg-white/40" />}
                />
              ) : (
                <div className="h-full w-full bg-white/40" />
              )}
              <span className="absolute bottom-2 right-1.5 h-4 w-4 rounded-full border-2 border-white bg-emerald-400" />
            </div>
          </div>
        </div>

        <div className="px-5 pb-6 pt-16 text-center">
          <h1 className="text-[40px] font-semibold leading-none text-slate-900 drop-shadow-[0_2px_4px_rgba(255,255,255,0.3)]">
            {name}
          </h1>
          <p className="mt-1.5 text-[18px] font-medium text-slate-700">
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

          <div className="mt-5 flex items-start justify-center gap-3">
            <ActionTile
              icon={Phone}
              href={`tel:${phone_number}`}
              disabled={!phone_number}
              label="Phone"
              wrapperClassName="flex flex-col items-center gap-1.5"
              linkClassName="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/55 text-slate-800 shadow-[0_4px_14px_rgba(17,24,39,0.14)] backdrop-blur-md transition-all duration-200 hover:bg-white/75 hover:shadow-[0_6px_16px_rgba(17,24,39,0.22)]"
              iconClassName="h-4.5 w-4.5 text-slate-800"
              labelClassName="text-[11px] font-medium text-slate-700"
            />
            <ActionTile
              icon={Mail}
              href={`mailto:${email}`}
              disabled={!email}
              label="Mail"
              wrapperClassName="flex flex-col items-center gap-1.5"
              linkClassName="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/55 text-slate-800 shadow-[0_4px_14px_rgba(17,24,39,0.14)] backdrop-blur-md transition-all duration-200 hover:bg-white/75 hover:shadow-[0_6px_16px_rgba(17,24,39,0.22)]"
              iconClassName="h-4.5 w-4.5 text-slate-800"
              labelClassName="text-[11px] font-medium text-slate-700"
            />
            <ActionTile
              icon={MessageCircle}
              href={whatsappHref}
              disabled={!whatsappHref}
              label="WhatsApp"
              wrapperClassName="flex flex-col items-center gap-1.5"
              linkClassName="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/55 text-slate-800 shadow-[0_4px_14px_rgba(17,24,39,0.14)] backdrop-blur-md transition-all duration-200 hover:bg-white/75 hover:shadow-[0_6px_16px_rgba(17,24,39,0.22)]"
              iconClassName="h-4.5 w-4.5 text-slate-800"
              labelClassName="text-[11px] font-medium text-slate-700"
            />
            {websiteHref && (
              <ActionTile
                icon={Globe}
                href={websiteHref}
                label="Website"
                wrapperClassName="flex flex-col items-center gap-1.5"
                linkClassName="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/55 text-slate-800 shadow-[0_4px_14px_rgba(17,24,39,0.14)] backdrop-blur-md transition-all duration-200 hover:bg-white/75 hover:shadow-[0_6px_16px_rgba(17,24,39,0.22)]"
                iconClassName="h-4.5 w-4.5 text-slate-800"
                labelClassName="text-[11px] font-medium text-slate-700"
              />
            )}
            {location_url && (
              <ActionTile
                icon={MapPin}
                href={location_url}
                label="Location"
                wrapperClassName="flex flex-col items-center gap-1.5"
                linkClassName="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/55 text-slate-800 shadow-[0_4px_14px_rgba(17,24,39,0.14)] backdrop-blur-md transition-all duration-200 hover:bg-white/75 hover:shadow-[0_6px_16px_rgba(17,24,39,0.22)]"
                iconClassName="h-4.5 w-4.5 text-slate-800"
                labelClassName="text-[11px] font-medium text-slate-700"
              />
            )}
          </div>

          <div className="mt-6 flex justify-center">
            <div className="rounded-2xl border border-white/55 bg-white/28 p-3 shadow-[0_8px_20px_rgba(37,47,120,0.24)] backdrop-blur-md">
              <div className="rounded-xl bg-white p-2">
                <QRCodeSVG value={resolvedQrValue} size={106} level="M" />
              </div>
              <button
                type="button"
                className="mt-3 w-full rounded-full bg-gradient-to-r from-[#6ea2ff] via-[#6b83f2] to-[#7f62ef] py-2 text-xs font-semibold text-white shadow"
              >
                Scan to Connect
              </button>
            </div>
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
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/70 bg-white/65 text-slate-700 shadow-[0_4px_10px_rgba(17,24,39,0.12)] backdrop-blur-md transition hover:bg-white/85"
                >
                  <SocialIcon icon={social.icon} name={social.name} />
                </a>
              ))}
            </div>
          )}

          <button
            onClick={onAddToContact}
            className={`mt-6 w-full rounded-full ${theme.saveButtonBg} ${theme.saveButtonText} py-3 font-semibold ${theme.saveButtonHover}`}
          >
            {isSaving ? "Saved" : "Save Contact"}
          </button>

          {availableAppointments.length > 0 && (
            <button
              onClick={() => setIsBookingOpen(true)}
              className={`mt-3 w-full rounded-full ${theme.accentBg} ${theme.accentText} py-3 font-semibold ${theme.accentHoverBg} flex items-center justify-center gap-2`}
            >
              <Calendar className="w-5 h-5" />
              Book an appointment
            </button>
          )}
          {is_promotional == 1 && (
            <button
              onClick={handleGetOwnCard}
              className={`mt-3 w-full rounded-full ${theme.accentBg} ${theme.accentText} py-3 font-semibold ${theme.accentHoverBg} flex items-center justify-center gap-2`}
            >
                <MessageCircle className="w-5 h-5" />
              Get your own card
            </button>
          )}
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
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close bio modal"
            className="absolute inset-0 bg-slate-900/55 backdrop-blur-sm"
            onClick={() => setIsBioOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/60 bg-white/75 p-5 text-left text-slate-800 shadow-2xl backdrop-blur-xl">
            <div className="mb-3 flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold text-violet-700">
                Professional Bio
              </h3>
              <button
                type="button"
                onClick={() => setIsBioOpen(false)}
                className="rounded-md p-1 text-slate-500 transition hover:bg-white/80 hover:text-slate-700"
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

export default GlassmorphismComponent;
