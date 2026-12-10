"use client";

import React, { useState, useMemo, useCallback, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import ProfileImage from "@/src/components/ProfileImage";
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
import { useGetWebsiteSiteSettings } from "@/src/api/profile";
import { ModernDarkTheme as theme } from "./ModernDark";
import { buildWhatsAppHref } from "../validation/whatsapp";
import { ActionTile, SocialIcon } from "../component";

const BookingModal = lazy(() => import("@/app/components/BookingModal"));

const ModernDarkComponent = React.memo(
  ({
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

    const bioText = useMemo(
      () => String(professional_narrative || "").trim(),
      [professional_narrative],
    );

    const websiteHref = useMemo(() => {
      if (!website_url) return null;
      return website_url.startsWith("http")
        ? website_url
        : `https://${website_url}`;
    }, [website_url]);

    const whatsappHref = useMemo(() => {
      return buildWhatsAppHref(phone_number);
    }, [phone_number]);

    const resolvedQrValue = useMemo(() => {
      // Debug: Log what we receive

      // Extract phone numbers from phone_numbers array where channel is 'phone'
      const phoneNumbersList = (phone_numbers || [])
        .filter((p) => p.channel === "phone")
        .map((p) => p.phone_number);

      // Debug: Log filtered phone numbers

      const vcfResult = generateCompactVCFQR({
        name,
        phone_numbers: phone_numbers,
        email,
        organization,
      });

      // Debug: Log the generated VCF

      return vcfResult;
    }, [name, phone_numbers, email, organization]);

    const availableAppointments = useMemo(
      () => (availability || []).filter((a) => a.status === "available"),
      [availability],
    );

    const visibleSocialLinks = useMemo(
      () =>
        (socialLinks || [])
          .map((item) => {
            const rawHref = String(item?.href || item?.value || "").trim();
            if (!rawHref) return null;

            const href = rawHref.startsWith("http")
              ? rawHref
              : `https://${rawHref}`;

            return {
              key: item?.key || item?.name || href,
              name: item?.name || "Social",
              icon: item?.icon,
              href,
            };
          })
          .filter(Boolean),
      [socialLinks],
    );

    const handleBookingOpen = useCallback(() => setIsBookingOpen(true), []);
    const handleBookingClose = useCallback(() => setIsBookingOpen(false), []);
    const handleBioOpen = useCallback(() => setIsBioOpen(true), []);
    const handleBioClose = useCallback(() => setIsBioOpen(false), []);

    return (
      <div className={`min-h-[100dvh] w-full ${theme.mainBg} px-0 py-0 sm:px-4 sm:py-4`}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative min-h-[100dvh] w-full overflow-hidden rounded-none border-0 bg-[#0b1026] shadow-none sm:mx-auto sm:min-h-0 sm:max-w-[420px] sm:rounded-[28px] sm:border sm:border-indigo-950/70 sm:shadow-[0_30px_70px_rgba(0,0,0,0.45)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0, 4, 248, 0.12),transparent_35%),radial-gradient(circle_at_bottom,rgba(168,85,247,0.08),transparent_28%)]" />

          {/* BANNER HEADER - DARK THEME */}
          <div className="relative h-[260px] overflow-hidden rounded-t-[38px] bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#312E81]">
            {/* Ambient Light Accents */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_24%,rgba(99,102,241,0.15),transparent_35%),radial-gradient(circle_at_10%_16%,rgba(255,255,255,0.05),transparent_20%)]" />

            {/* Company logo + Name Section */}
            <div className="relative z-30 flex items-start gap-4 px-6 pt-6">
              {company_logo && (
                <div className="h-12 w-12 flex-shrink-0 rounded-[18px] bg-white p-2 shadow-[0_10px_24px_rgba(0,0,0,0.14)]">
                  <ProfileImage
                    src={company_logo}
                    alt="Logo"
                    width={48}
                    height={48}
                    className="h-full w-full object-contain"
                    loading="eager"
                  />
                </div>
              )}
              <div className="pt-1">
                <h2 className="text-[18px] font-extrabold leading-none tracking-tight text-white">
                  {organization}
                </h2>
                {organization_slogan && (
                  <p className="mt-2 max-w-[235px] text-[14px] font-medium leading-snug text-slate-400">
                    {organization_slogan}
                  </p>
                )}
              </div>
            </div>

            {/* Dotted Pattern - Standalone SVG */}
            <svg
              className="absolute top-2 right-2 z-40 h-24 w-24"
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
                  <circle cx="2" cy="2" r="1" fill="#6366f1" opacity="0.7" />
                </pattern>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="50"
                fill="url(#dotPatternStandalone)"
              />
            </svg>

            {/*
              SINGLE SVG — fill + stroke share the exact same path.
              Both start from the left edge at y=135 (mid-height) so there is
              NO excess dark block in the top-left corner.
              The blue stroke traces the fill top edge precisely.
            */}
            <svg
              viewBox="0 0 600 260"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 z-20 h-full w-full"
            >
              {/* Dark filled wave — starts mid-left, dips to trough, rises right */}
              <path
                d="M0,135
                   C50,135 95,150 150,175
                   C200,197 245,218 300,212
                   C355,206 415,182 475,166
                   C525,153 565,148 600,147
                   L600,260 L0,260 Z"
                fill="#0b1026"
              />
              {/* Blue stroke — identical open curve, no closing lines */}
              <path
                d="M0,135
                   C50,135 95,150 150,175
                   C200,197 245,218 300,212
                   C355,206 415,182 475,166
                   C525,153 565,148 600,147"
                fill="none"
                stroke="#3b5bdb"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Profile image — centred at the trough of the front wave */}
            <div className="absolute bottom-3 left-1/2 z-50 -translate-x-1/2">
              <div className="relative h-28 w-28 overflow-hidden rounded-full border-[4px] border-[#0b1026] bg-[#12183a] shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
                {profile_image ? (
                  <ProfileImage
                    src={profile_image}
                    alt={name || "Profile"}
                    width={112}
                    height={112}
                    className="h-full w-full object-cover"
                    loading="eager"
                    fallback={<div className="h-full w-full bg-slate-300" />}
                  />
                ) : (
                  <div className="h-full w-full bg-slate-300" />
                )}
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="relative z-[4] px-6 pt-5 text-center">
            <h1 className="text-[29px] font-extrabold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
              {name}
            </h1>
            <p className="mt-1 text-[15px] font-medium text-[#8fb2ff]">
              {executive_title}
            </p>

            {professional_narrative && (
              <button
                type="button"
                onClick={handleBioOpen}
                className="mt-2 text-xs font-semibold text-indigo-100 underline decoration-indigo-300/70 underline-offset-4 transition hover:text-white"
              >
                View Bio
              </button>
            )}


            <div className="mt-5 flex items-center  justify-center gap-6">
              <ActionTile
                icon={Phone}
                href={phone_number ? `tel:${phone_number}` : undefined}
                disabled={!phone_number}
                label="Call"
                wrapperClassName="flex flex-col items-center gap-1"
                linkClassName="flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 bg-[#1d2244] text-white border-indigo-400/40 shadow-[0_0_18px_rgba(99,102,241,0.12)] hover:bg-[#252b56] hover:border-indigo-200/70 hover:shadow-[0_0_22px_rgba(168,85,247,0.25)]"
                iconClassName="h-5 w-5 drop-shadow-[0_0_4px_rgba(199,210,254,0.5)]"
                labelClassName="text-[11px] font-medium text-indigo-100/90"
              />
              <ActionTile
                icon={Mail}
                href={email ? `mailto:${email}` : undefined}
                disabled={!email}
                label="Email"
                wrapperClassName="flex flex-col items-center gap-1"
                linkClassName="flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 bg-[#1d2244] text-white border-indigo-400/40 shadow-[0_0_18px_rgba(99,102,241,0.12)] hover:bg-[#252b56] hover:border-indigo-200/70 hover:shadow-[0_0_22px_rgba(168,85,247,0.25)]"
                iconClassName="h-5 w-5 drop-shadow-[0_0_4px_rgba(199,210,254,0.5)]"
                labelClassName="text-[11px] font-medium text-indigo-100/90"
              />

              <ActionTile
                icon={MessageCircle}
                href={whatsappHref}
                disabled={!whatsappHref}
                label="Message"
                wrapperClassName="flex flex-col items-center gap-1"
                linkClassName="flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 bg-[#1d2244] text-white border-indigo-400/40 shadow-[0_0_18px_rgba(99,102,241,0.12)] hover:bg-[#252b56] hover:border-indigo-200/70 hover:shadow-[0_0_22px_rgba(168,85,247,0.25)]"
                iconClassName="h-5 w-5 drop-shadow-[0_0_4px_rgba(199,210,254,0.5)]"
                labelClassName="text-[11px] font-medium text-indigo-100/90"
              />


              {websiteHref && (
                <ActionTile
                  icon={Globe}
                  href={websiteHref}
                  disabled={!websiteHref}
                  label="Website"
                  wrapperClassName="flex flex-col items-center gap-1"
                  linkClassName="flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 bg-[#1d2244] text-white border-indigo-400/40 shadow-[0_0_18px_rgba(99,102,241,0.12)] hover:bg-[#252b56] hover:border-indigo-200/70 hover:shadow-[0_0_22px_rgba(168,85,247,0.25)]"
                  iconClassName="h-5 w-5 drop-shadow-[0_0_4px_rgba(199,210,254,0.5)]"
                  labelClassName="text-[11px] font-medium text-indigo-100/90"
                />
              )}

              {location_url && (
                <ActionTile
                  icon={MapPin}
                  href={location_url}
                  disabled={!location_url}
                  label="Location"
                  wrapperClassName="flex flex-col items-center gap-1"
                  linkClassName="flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 bg-[#1d2244] text-white border-indigo-400/40 shadow-[0_0_18px_rgba(99,102,241,0.12)] hover:bg-[#252b56] hover:border-indigo-200/70 hover:shadow-[0_0_22px_rgba(168,85,247,0.25)]"
                  iconClassName="h-5 w-5 drop-shadow-[0_0_4px_rgba(199,210,254,0.5)]"
                  labelClassName="text-[11px] font-medium text-indigo-100/90"
                />
              )}
            </div>

            {/* QR SECTION */}
            <div className="mt-6 mb-4 flex flex-col items-center">
              <div className="rounded-[18px] border border-white/12 bg-[linear-gradient(180deg,rgba(24,30,63,0.95),rgba(12,16,39,0.98))] p-3 shadow-[0_0_30px_rgba(0,0,0,0.35)]">
                <div className="rounded-[12px] bg-white p-2">
                  <QRCodeSVG
                    value={resolvedQrValue}
                    size={124}
                    fgColor="#111827"
                    bgColor="#ffffff"
                    level="M"
                  />
                </div>

                <button
                  type="button"
                  className="mt-3 w-full rounded-b-[12px] rounded-t-[10px] bg-[linear-gradient(90deg,#43c6ff_0%,#8b5cf6_50%,#d946ef_100%)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_18px_rgba(139,92,246,0.25)] transition hover:brightness-110"
                >
                  Scan to Connect
                </button>
              </div>
            </div>

            {visibleSocialLinks.length > 0 && (
              <div className="my-4 flex justify-center gap-3 ">
                {visibleSocialLinks.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#1a2147] text-white shadow-[0_8px_16px_rgba(0,0,0,0.28)] transition hover:bg-[#232b59]"
                  >
                    <SocialIcon icon={social.icon} name={social.name} />
                  </a>
                ))}
              </div>
            )}

            <button
              onClick={onAddToContact}
              className={` w-full rounded-full py-3 font-semibold text-white transition ${theme.saveButtonBg} ${theme.saveButtonHover}`}
            >
              {isSaving ? "Saved" : "Save Contact"}
            </button>

            {availableAppointments.length > 0 && (
              <button
                onClick={handleBookingOpen}
                className={`mt-3 flex w-full items-center justify-center gap-2 rounded-full py-3 font-semibold ${theme.accentBg} ${theme.accentText}`}
              >
                <Calendar className="h-5 w-5" />
                Book an appointment
              </button>
            )}
            {is_promotional == 1 && (
              <button
                onClick={handleGetOwnCard}
                className={`mt-3 flex w-full items-center justify-center gap-2 rounded-full py-3 font-semibold bg-[#8860F6] text-white hover:bg-emerald-500`}
              >
                <MessageCircle className="h-5 w-5" />
                Get your own card
              </button>
            )}
          </div>
        </motion.div>

        {isBookingOpen && (
          <Suspense
            fallback={<div className="p-4 text-center">Loading booking...</div>}
          >
            <BookingModal
              isOpen={isBookingOpen}
              onClose={handleBookingClose}
              userId={userId}
              availability={availability}
              profileName={name}
            />
          </Suspense>
        )}

        {isBioOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <button
              type="button"
              aria-label="Close bio modal"
              className="absolute inset-0 bg-slate-950/75"
              onClick={handleBioClose}
            />
            <div className="relative z-10 w-full max-w-md rounded-2xl border border-indigo-300/30 bg-[#101333] p-5 text-left text-indigo-50 shadow-2xl">
              <div className="mb-3 flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold">Professional Bio</h3>
                <button
                  type="button"
                  onClick={handleBioClose}
                  className="rounded-md p-1 text-indigo-200 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="max-h-[55vh] overflow-y-auto pr-1 text-sm leading-relaxed text-indigo-100/90">
                {bioText || "No professional narrative has been added yet."}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  },
);

ModernDarkComponent.displayName = "ModernDarkComponent";

export { ModernDarkComponent };
export default ModernDarkComponent;
