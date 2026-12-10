"use client";

import React, { useState } from "react";
import BookingModal from "@/app/components/BookingModal";
import { motion } from "framer-motion";
import { Phone, Mail, Instagram, Linkedin, User } from "lucide-react";
import { useGetWebsiteSiteSettings } from "@/src/api/profile";
import { WhatsAppIcon } from "@/lib/icons";
import { buildWhatsAppHref } from "../validation/whatsapp";
import { ActionTile, SocialIcon } from "../component";

const ProfileImagePlaceholder = ({ className = "", iconClassName = "w-10 h-10" }) => (
  <div className={`flex items-center justify-center bg-[#cdd8ec] ${className}`}>
    <User className={`${iconClassName} text-[#5f86e8]`} />
  </div>
);


export const SophiaWaveComponent = ({
  name,
  executive_title,
  organization,
  organization_slogan,
  profile_image,
  company_logo,
  contactLinks,
  activeNodes,
  professional_narrative,
  isSaving,
  isProfileImageBroken,
  onAddToContact,
  onProfileImageError,
  userId,
  is_promotional,
}) => {
  const [isBioExpanded, setIsBioExpanded] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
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

  const slogan = String(organization_slogan || "").trim();
  const narrative = String(professional_narrative || "").trim();
  const shortNarrativeLimit = 180;
  const isNarrativeLong = narrative.length > shortNarrativeLimit;
  const displayedNarrative = isBioExpanded || !isNarrativeLong
    ? narrative
    : `${narrative.slice(0, shortNarrativeLimit).trimEnd()}...`;
  const IMAGE_BASE = "https://growsnapapi.walkershive.com.np/";
  const companyLogoSrc = company_logo
    ? company_logo.startsWith("http")
      ? company_logo
      : `${IMAGE_BASE}${company_logo}`
    : null;
  const hasProfileImage = Boolean(profile_image) && !isProfileImageBroken;
  
  return (
    <div className="relative mx-auto max-w-full sm:max-w-md px-0 sm:px-4 py-0 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 18, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        className="relative overflow-hidden rounded-none sm:rounded-[34px] border-0 sm:border border-slate-200 bg-white shadow-none sm:shadow-[0_28px_90px_rgba(15,23,42,0.18)] min-h-screen sm:min-h-0"
      >
        <div className="relative h-[35vh] min-h-[260px] sm:h-[360px] overflow-hidden bg-slate-100">
          {hasProfileImage ? (
            <img
              src={profile_image}
              alt={name}
              className="absolute inset-0 h-full w-full object-cover"
              referrerPolicy="no-referrer"
              onError={onProfileImageError}
            />
          ) : (
            <ProfileImagePlaceholder className="absolute inset-0" iconClassName="w-16 h-16" />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02)_0%,rgba(255,255,255,0.06)_62%,rgba(0,0,0,0.06)_100%)]" />
          {companyLogoSrc && (
            <img src={companyLogoSrc} alt="Company logo" className="absolute right-4 top-4 h-12 w-12 object-contain" />
          )}
        </div>

        <div className="relative -mt-8 rounded-t-[30px] bg-white px-6 sm:px-5 pb-28 pt-4 sm:pt-3 overflow-y-auto max-h-[65vh] sm:max-h-none">
          <div className="mb-5 sm:mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[36px] sm:text-[32px] leading-none font-black text-slate-900">{name}</h2>
              <p className="mt-3 sm:mt-2 text-base sm:text-sm font-medium text-slate-700">{executive_title}</p>
              <p className="text-base sm:text-sm text-slate-500">{organization}</p>
              {slogan && <p className="mt-1 text-xs italic text-slate-500">{slogan}</p>}
            </div>
          </div>

          <div className="mt-5 sm:mt-4 flex flex-wrap gap-2 sm:gap-2">
            {contactLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                title={link.label}
                className="flex h-11 sm:h-9 w-11 sm:w-9 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 transition-colors hover:bg-blue-100"
              >
                <span className={link.color}>{link.icon}</span>
              </a>
            ))}
          </div>

          <div className="mt-5 sm:mt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-3">
            {(activeNodes || []).slice(0, 2).map((node, idx) => (
              <a
                key={node.id || idx}
                href={node.url.startsWith("http") ? node.url : `https://${node.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 sm:w-11 h-14 sm:h-11 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100"
                title={node.social_media?.name || "Social"}
              >
                {idx === 0 ? <Instagram className="w-6 sm:w-5 h-6 sm:h-5" /> : <Linkedin className="w-6 sm:w-5 h-6 sm:h-5" />}
              </a>
            ))}
          </div>

          {narrative && (
            <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
              <h3 className="text-sm font-bold text-slate-800">About Me</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{displayedNarrative}</p>
              {isNarrativeLong && (
                <button
                  type="button"
                  onClick={() => setIsBioExpanded((prev) => !prev)}
                  className="mt-3 text-xs font-bold uppercase tracking-wide text-blue-700 hover:text-blue-800"
                >
                  {isBioExpanded ? "Less" : "More"}
                </button>
              )}
            </div>
          )}
        </div>

        {is_promotional == 1 && (
          <button
            type="button"
            onClick={handleGetOwnCard}
            className="fixed left-1/2 -translate-x-1/2 bottom-20 z-50 w-[260px] sm:w-[260px] rounded-full px-8 sm:px-6 py-4 sm:py-3 text-base sm:text-sm font-black text-white shadow-[0_10px_24px_rgba(16,185,129,0.18)] bg-emerald-600 hover:bg-emerald-500"
          >
              <MessageCircle className="h-5 w-5" />
            Get your own card
          </button>
        )}

        <button
          type="button"
          onClick={onAddToContact}
          className="fixed left-1/2 -translate-x-1/2 bottom-6 z-50 w-[260px] sm:w-[260px] rounded-full px-8 sm:px-6 py-4 sm:py-3 text-base sm:text-sm font-black text-white shadow-[0_10px_24px_rgba(59,130,246,0.35)]"
          style={{ backgroundColor: "#3b82f6" }}
        >
          {isSaving ? "Added" : "Add to Contact"}
        </button>

        <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} userId={userId} profileName={name} />
      </motion.div>
    </div>
  );
};
