"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useParams, useSearchParams } from "next/navigation";
import {
  Phone,
  Mail,
  MessageCircle,
  Globe,
  MapPin,
  UserPlus,
  Star,
  ChevronRight,
  Send,
  AlertCircle,
  Instagram,
  Linkedin,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { generateVCard } from "@/lib/utils";
import { getDesignStyles } from "@/lib/profileDesigns";
import { DUMMY_PROFILE } from "@/lib/dummyProfileData";
import { useGetPublicProfile } from "@/src/api/profile";
// Old Themes
// import { KevinMonoComponent } from "../../p/[slug]/Themes/KevinMono/KevinMonoComponent";
// import { BerthaClassicComponent } from "../../p/[slug]/Themes/BerthaClassic/BerthaClassicComponent";
// import { ProfessionalWaveComponent } from "../../p/[slug]/Themes/ProfessionalWave/ProfessionalWaveComponent";
// New Themes
const ImportedCard = dynamic(() => import("@/components/card-templates/ImportedCard"), { ssr: false });
const GlassmorphismComponent = dynamic(
  () => import("../p/[slug]/Themes/GlassMorphism/GlassMorphismComponent"),
  { ssr: false }
);
const NeonLimeComponent = dynamic(
  () => import("../p/[slug]/Themes/NeonLime/NeonLimeComponent"),
  { ssr: false }
);
const ReferenceCollection = dynamic(
  () => import("../p/[slug]/Themes/ReferenceCollection/ReferenceCollection"),
  { ssr: false }
);

// ────────────────────────────────────────────────────────────────────────────
import "@fortawesome/fontawesome-free/css/all.min.css";

const PROFILE_DESIGN_STORAGE_KEY = "growsnap_profile_design";
const PROFILE_DESIGN_CHANGE_EVENT = "growsnap-profile-design-change";
const IMAGE_BASE = "https://growsnapapi.walkershive.com.np/";
const DEFAULT_DESIGN_THEME = "coral-bloom";
const IMPORTED_DESIGNS = ["executive-dark", "luxury-black-gold", "digital-identity", "futuristic-interface", "abstract-geometry", "portfolio-showcase", "vibrant-gradient", "scandinavian-minimal", "soft-pastel", "modern-monochrome", "elegant-beige"];

const SUPPORTED_PROFILE_DESIGNS = [
  // "sophia-wave", "lucy-diamond",
  // "kevin-mono",
  // "bertha-classic",
  // "professional-wave",
  // "neo-glass",
  // "minimal-black",
  // ── New themes ──
  "glassmorphism",
  "neon-lime",
  "cosmic-purple",
  "coral-bloom",
  "mountain-blue",
  "lavender-garden",
  "teal-pulse",
  ...IMPORTED_DESIGNS,
];

const DESIGN_CATALOG = [
  // { id: "sophia-wave", name: "Sophia Wave" },
  // { id: "lucy-diamond", name: "Lucy Diamond" },
  // { id: "kevin-mono",         name: "Kevin Mono" },
  // { id: "bertha-classic",     name: "Bertha Classic" },
  // { id: "professional-wave",  name: "Professional Wave" },
  // { id: "neo-glass",          name: "Neo Glass" },
  // { id: "minimal-black",      name: "Minimal Black" },
  // ── New themes ──
  { id: "glassmorphism", name: "Glassmorphism" },
  { id: "neon-lime", name: "Ocean Glow" },
  { id: "cosmic-purple", name: "Cosmic Purple" },
  { id: "coral-bloom", name: "Coral Bloom" },
  { id: "mountain-blue", name: "Mountain Blue" },
  { id: "lavender-garden", name: "Lavender Garden" },
  { id: "teal-pulse", name: "Teal Pulse" },
  { id: "executive-dark", name: "Executive Dark" },
  { id: "luxury-black-gold", name: "Luxury Black & Gold" },
  { id: "digital-identity", name: "Digital Identity" },
  { id: "futuristic-interface", name: "Futuristic Interface" },
  { id: "abstract-geometry", name: "Abstract Geometry" },
  { id: "portfolio-showcase", name: "Portfolio Showcase" },
  { id: "vibrant-gradient", name: "Vibrant Gradient" },
  { id: "scandinavian-minimal", name: "Scandinavian Minimal" },
  { id: "soft-pastel", name: "Soft Pastel" },
  { id: "modern-monochrome", name: "Modern Monochrome" },
  { id: "elegant-beige", name: "Elegant Beige" },
];

const THEME_ID_TO_DESIGN_ID = {};

const isSupportedDesignId = (value) =>
  SUPPORTED_PROFILE_DESIGNS.includes(String(value || ""));
const normalizeKey = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const getWhatsAppHref = (phone, name) => {
  const phoneDigits = String(phone || "").replace(/\D/g, "");
  if (!phoneDigits) return null;
  const firstName =
    String(name || "")
      .trim()
      .split(" ")[0] || "there";
  const text = encodeURIComponent(`Hi ${firstName}, I found your profile.`);
  return `https://wa.me/${phoneDigits}?text=${text}`;
};

const getLocationHref = (address) => {
  const value = String(address || "").trim();
  if (!value) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(value)}`;
};

const resolveDesignIdFromThemeRecord = (theme) => {
  if (!theme) return null;

  const themeCandidates = [
    theme?.id,
    theme?.theme_id,
    theme?.slug,
    theme?.key,
    theme?.code,
    theme?.name,
    theme?.title,
    theme?.profile_design_id,
  ]
    .map(normalizeKey)
    .filter(Boolean);

  const matched = DESIGN_CATALOG.find((design) => {
    const designCandidates = [design.id, design.name].map(normalizeKey);
    return designCandidates.some((candidate) =>
      themeCandidates.includes(candidate),
    );
  });

  return matched?.id || null;
};

const SocialIcon = ({ icon }) => {
  if (!icon) return <Globe className="w-5 h-5" />;
  const isFaClass =
    icon.startsWith("fa-") ||
    icon.startsWith("fab ") ||
    icon.startsWith("fas ") ||
    icon.startsWith("far ");
  if (isFaClass) return <i className={`${icon} text-lg`} />;
  return <Globe className="w-5 h-5" />;
};

const ProfileImagePlaceholder = ({
  className = "",
  iconClassName = "w-10 h-10",
}) => (
  <div className={`flex items-center justify-center bg-[#cdd8ec] ${className}`}>
    <User className={`${iconClassName} text-[#5f86e8]`} />
  </div>
);

export default function Profile() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = params?.slug;
  const isNumericPathId = /^\d+$/.test(String(slug || ""));
  const isPreview = searchParams?.get("preview") === "true";
  const isDashboardPreview = searchParams?.get("dashboardPreview") === "true";
  const requestedDesign = searchParams?.get("design");
  const useDashboardProfile = isDashboardPreview && searchParams?.get("previewSource") === "dashboard";
  const [dashboardProfile, setDashboardProfile] = useState(null);
  const [previewFallback, setPreviewFallback] = useState(false);

  useEffect(() => {
    if (!useDashboardProfile || window.parent === window) {
      setPreviewFallback(true);
      return;
    }
    setDashboardProfile(null);
    setPreviewFallback(false);
    let timeout;
    const receiveProfile = (event) => {
      if (event.origin !== window.location.origin || event.source !== window.parent || event.data?.type !== "growsnap-preview-profile") return;
      const profile = event.data.profile;
      if (!profile || ![profile.username, profile.slug, String(profile.id)].some(value => String(value || "") === String(slug))) return;
      window.clearTimeout(timeout);
      setDashboardProfile(profile);
    };
    window.addEventListener("message", receiveProfile);
    window.parent.postMessage({ type: "growsnap-preview-ready" }, window.location.origin);
    timeout = window.setTimeout(() => setPreviewFallback(true), 3000);
    return () => { window.removeEventListener("message", receiveProfile); window.clearTimeout(timeout); };
  }, [useDashboardProfile, slug]);
  const [isSaving, setIsSaving] = useState(false);
  const [berthaActiveTab, setBerthaActiveTab] = useState("bio");
  const [isProfileImageBroken, setIsProfileImageBroken] = useState(false);

  const {
    profileData: fetchedProfile,
    error,
    isLoading,
  } = useGetPublicProfile(isPreview || (useDashboardProfile && (dashboardProfile || !previewFallback)) ? null : slug);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [designTheme, setDesignTheme] = useState(DEFAULT_DESIGN_THEME);

  const profileData = isPreview ? DUMMY_PROFILE : dashboardProfile || fetchedProfile;
  const waitingForDashboard = useDashboardProfile && !dashboardProfile && !previewFallback;
  
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (isSupportedDesignId(requestedDesign)) {
      setDesignTheme(requestedDesign);
      return;
    }

    const directThemeObject = profileData?.theme || profileData?.themes || profileData?.setting?.theme || profileData?.settings?.theme || profileData?.settings?.themes;
    const designFromThemeObject = resolveDesignIdFromThemeRecord(directThemeObject);
    if (isSupportedDesignId(designFromThemeObject)) {
      setDesignTheme(designFromThemeObject);
      return;
    }

    const apiThemeId =
      profileData?.themes_id ??
      profileData?.theme_id ??
      profileData?.settings?.themes_id ??
      profileData?.settings?.theme_id;

    const mappedDesignId = THEME_ID_TO_DESIGN_ID[String(apiThemeId || "")];
    if (isSupportedDesignId(mappedDesignId)) {
      setDesignTheme(mappedDesignId);
      return;
    }

    const apiDesignId = profileData?.profile_design_id;
    if (isSupportedDesignId(apiDesignId)) {
      setDesignTheme(apiDesignId);
      return;
    }

    if (!isPreview && !isDashboardPreview) {
      setDesignTheme(DEFAULT_DESIGN_THEME);
      return;
    }

    const storedDesign = window.localStorage.getItem(
      PROFILE_DESIGN_STORAGE_KEY,
    );
    if (isSupportedDesignId(storedDesign)) {
      setDesignTheme(storedDesign);
      return;
    }

    setDesignTheme(DEFAULT_DESIGN_THEME);
  }, [
    profileData?.profile_design_id,
    profileData?.themes_id,
    profileData?.theme_id,
    profileData?.settings?.themes_id,
    profileData?.settings?.theme_id,
    profileData?.theme?.id,
    profileData?.themes?.id,
    profileData?.theme?.name,
    profileData?.themes?.name,
    requestedDesign,
    isDashboardPreview,
    isPreview,
  ]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (isSupportedDesignId(requestedDesign)) {
      setDesignTheme(requestedDesign);
      return;
    }

    const handleStorageChange = () => {
      const storedDesign = window.localStorage.getItem(
        PROFILE_DESIGN_STORAGE_KEY,
      );
      if (isSupportedDesignId(storedDesign)) {
        setDesignTheme(storedDesign);
      }
    };

    const handleMessage = (event) => {
      if (event.origin !== window.location.origin) return;
      if (event?.data?.type !== PROFILE_DESIGN_CHANGE_EVENT) return;
      const designId = event?.data?.designId;
      if (isSupportedDesignId(designId)) {
        setDesignTheme(designId);
      }
    };

    const handleDesignChange = (event) => {
      const designId = event?.detail?.designId;
      if (isSupportedDesignId(designId)) {
        window.addEventListener("message", handleMessage);
        setDesignTheme(designId);
        return;
      }
      window.removeEventListener("message", handleMessage);
      handleStorageChange();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener(PROFILE_DESIGN_CHANGE_EVENT, handleDesignChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener(
        PROFILE_DESIGN_CHANGE_EVENT,
        handleDesignChange,
      );
    };
  }, []);

  if (!slug && !isPreview) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-amber-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">Profile Not Found</h1>
          <p className="text-gray-600 mb-6">
            This page requires a profile slug or ID in the URL.
            <br />
            Examples: <strong>/profile/john-doe</strong> or{" "}
            <strong>/profile/6</strong>
          </p>
          <a
            href="/"
            className="inline-flex items-center px-6 py-3 text-white rounded-xl transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--theme-primary)" }}
          >
            ← Back to Home
          </a>
        </div>
      </div>
    );
  }

  if ((isLoading || waitingForDashboard) && !profileData && !isPreview) {
    return (
      <div className="min-h-screen bg-white text-black font-sans">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-200/20 blur-[120px] rounded-full" />
        </div>
        <div className="relative max-w-xl mx-auto px-6 pt-12 pb-32">
          <div className="relative bg-slate-50 border border-slate-200 rounded-[40px] p-8 mb-8 animate-pulse">
            <div className="flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-[32px] bg-slate-200 mb-6" />
              <div className="h-8 w-48 bg-slate-300 rounded-lg mb-2" />
              <div className="h-4 w-32 bg-slate-300 rounded mb-4" />
              <div className="flex gap-4 mb-6">
                <div className="h-3 w-24 bg-slate-300 rounded" />
                <div className="h-3 w-24 bg-slate-300 rounded" />
              </div>
              <div className="space-y-2 w-full max-w-sm">
                <div className="h-3 w-full bg-slate-300 rounded" />
                <div className="h-3 w-5/6 bg-slate-300 rounded mx-auto" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 mb-12">
            <div className="h-16 bg-slate-200 rounded-3xl animate-pulse" />
            <div className="h-14 bg-slate-100 border border-slate-300 rounded-3xl animate-pulse" />
          </div>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-5 bg-slate-50 border border-slate-200 rounded-[24px] animate-pulse mb-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-200" />
              <div className="flex-1 space-y-2">
                <div className="h-2 w-16 bg-slate-300 rounded" />
                <div className="h-3 w-32 bg-slate-300 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if ((error || !profileData) && !isPreview) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">Profile Not Found</h1>
          <p className="text-gray-600 mb-6">
            The profile could not be loaded.
            <br />
            It may not exist or is not publicly available.
            {!isNumericPathId && (
              <>
                <br />
                This link uses a slug. Try opening the numeric profile URL
                format: <strong>/profile/&lt;id&gt;</strong>.
              </>
            )}
          </p>
          <a
            href="/"
            className="inline-flex items-center px-6 py-3 text-white rounded-xl transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--theme-primary)" }}
          >
            ← Back to Home
          </a>
        </div>
      </div>
    );
  }

  const resolvedName =
    profileData?.name ||
    profileData?.full_name ||
    profileData?.display_name ||
    profileData?.username ||
    profileData?.user_name ||
    profileData?.user?.name ||
    profileData?.slug ||
    "";

  const phoneNumbers = (profileData.phone_numbers || [])
    .filter((p) => p.channel === "phone")
    .map((p) => p.phone_number);

  const {
    executive_title,
    organization,
    organization_slogan,
    organization_logo,
    company_logo,
    address,
    professional_narrative,
    phone_number,

    email,
    profile_image,
    ecosystem_nodes,
    whatsapp_number,
    website_url,
    location_url,
    id: userId,
    availability,
    is_promotional,
  } = profileData;
  const name = resolvedName;
  const hasProfileImage = Boolean(profile_image) && !isProfileImageBroken;

  const profileForVCard = { ...profileData, name };

  const handleAddToContact = () => {
    setIsSaving(true);
    generateVCard(profileForVCard);
    setTimeout(() => setIsSaving(false), 1800);
  };

  const activeNodes = ecosystem_nodes?.filter((node) => node.is_active) || [];
  const whatsappPhoneNumber = whatsapp_number || phone_number;
  const whatsappHref = getWhatsAppHref(whatsappPhoneNumber, name);
  const locationHref = location_url;
  const websiteHref = website_url
    ? website_url.startsWith("http")
      ? website_url
      : `https://${website_url}`
    : null;

  const contactLinks = [
    {
      key: "phone",
      icon: <Phone className="w-5 h-5" />,
      label: "Mobile",
      value: phone_number,
      href: `tel:${phone_number}`,
      color: "text-blue-600",
    },
    {
      key: "email",
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      color: "text-rose-600",
    },
    {
      key: "whatsapp",
      icon: <MessageCircle className="w-5 h-5" />,
      label: "WhatsApp",
      value: "Instant Message",
      href: whatsappHref,
      color: "text-emerald-600",
    },
    {
      key: "website",
      icon: <Globe className="w-5 h-5" />,
      label: "Website",
      value: website_url,
      href: websiteHref,
      color: "text-indigo-600",
    },
    {
      key: "location",
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: location_url,
      href: locationHref,
      color: "text-amber-600",
    },
  ].filter((l) => {
    if (l.key === "location" || l.key === "website") return l.href;
    return l.value;
  });

  const berthaSocialLinks = (activeNodes || []).map((node, index) => ({
    key: node.id || `social-${index}`,
    name: node.social_media?.name || "Social",
    icon: node.social_media?.icon,
    value: node.url,
    href: node.url?.startsWith("http") ? node.url : `https://${node.url}`,
  }));

  const qrTarget = String(
    profileData?.slug || slug || profileData?.id || "",
  ).trim();
  const qrPath = qrTarget
    ? `/profile/${encodeURIComponent(qrTarget)}`
    : "/profile";
  const profileQrUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${qrPath}`
      : qrPath;

  const organizationLogo = organization_logo || company_logo;

  // Shared props passed to the new themes
  const newThemeProps = {
    name,
    executive_title,
    professional_narrative,
    organization,
    organization_slogan,
    company_logo: organizationLogo,
    cover_image: profileData?.show_cover_photo !== false ? profileData?.cover_image : null,
    profile_image,
    phone_number,
    phone_numbers: phoneNumbers,
    email,
    website_url,
    address,
    location_url,
    socialLinks: berthaSocialLinks,
    qrValue: profileQrUrl,
    isSaving,
    isProfileImageBroken,
    onAddToContact: handleAddToContact,
    onProfileImageError: () => setIsProfileImageBroken(true),
    userId,
    availability,
    is_promotional,
  };

  return (
    <div
      className={`min-h-screen ${getDesignStyles(designTheme).mainBg} font-sans selection:bg-indigo-200/50`}
    >
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.9),_transparent_38%),radial-gradient(circle_at_bottom,_rgba(59,130,246,0.10),_transparent_45%)]" />
      </div>

      {/* ── Existing themes ──────────────────────────────────────────────────── */}
      {/* {designTheme === "bertha-classic" && (
        <BerthaClassicComponent
          name={name}
          executive_title={executive_title}
          organization={organization}
          organization_slogan={organization_slogan}
          profile_image={profile_image}
          company_logo={organizationLogo}
          contactLinks={contactLinks}
          activeNodes={activeNodes}
          professional_narrative={professional_narrative}
          isSaving={isSaving}
          isProfileImageBroken={isProfileImageBroken}
          onAddToContact={handleAddToContact}
          onProfileImageError={() => setIsProfileImageBroken(true)}
          userId={userId}
          availability={availability}
        />
      )}
      {designTheme === "professional-wave" && (
        <ProfessionalWaveComponent
          name={name}
          executive_title={executive_title}
          organization={organization}
          organization_slogan={organization_slogan}
          company_logo={organizationLogo}
          profile_image={profile_image}
          phone_number={phone_number}
          email={email}
          website_url={website_url}
          address={address}
          location_url={location_url}
          socialLinks={berthaSocialLinks}
          qrValue={profileQrUrl}
          isSaving={isSaving}
          isProfileImageBroken={isProfileImageBroken}
          onAddToContact={handleAddToContact}
          onProfileImageError={() => setIsProfileImageBroken(true)}
          userId={userId}
          availability={availability}
        />
      )}
      {/* Neo Glass — uncomment when ready
      {designTheme === "neo-glass" && (
        <NeoGlassComponent {...newThemeProps} />
      )} */}
      {/* {designTheme === "minimal-black" && (
        <MinimalBlackComponent
          name={name}
          executive_title={executive_title}
          organization={organization}
          organization_slogan={organization_slogan}
          address={address}
          profile_image={profile_image}
          company_logo={organizationLogo}
          contactLinks={contactLinks}
          activeNodes={activeNodes}
          professional_narrative={professional_narrative}
          isSaving={isSaving}
          isProfileImageBroken={isProfileImageBroken}
          onAddToContact={handleAddToContact}
          onProfileImageError={() => setIsProfileImageBroken(true)}
          userId={userId}
          availability={availability}
        />
      )} */}

      {/* ── New themes ───────────────────────────────────────────────────────── */}
      {designTheme === "glassmorphism" && (
        <GlassmorphismComponent {...newThemeProps} />
      )}
      {designTheme === "neon-lime" && (
        <NeonLimeComponent {...newThemeProps} />
      )}
      {["cosmic-purple", "coral-bloom", "mountain-blue", "lavender-garden", "teal-pulse"].includes(designTheme) && (
        <ReferenceCollection variant={designTheme} {...newThemeProps} />
      )}

      {IMPORTED_DESIGNS.includes(designTheme) && <ImportedCard design={designTheme} data={profileData} onSave={handleAddToContact} qrValue={typeof window !== "undefined" ? `${window.location.origin}/${encodeURIComponent(profileData?.username || slug)}` : profileQrUrl} showQr={isDashboardPreview && searchParams?.has("qr") ? searchParams.get("qr") === "1" : profileData?.settings?.show_qr_on_card !== false} />}

      {/* ── Endorsement modal ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showReviewForm && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowReviewForm(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-white w-full max-w-md rounded-t-[40px] sm:rounded-[40px] p-10 relative z-10 border border-slate-200"
            >
              <h3 className="text-2xl font-bold mb-2">
                Endorse {name?.split(" ")[0]}
              </h3>
              <p className="text-sm text-slate-600 mb-8">
                Share your professional experience.
              </p>
              <div className="space-y-6">
                <div className="flex justify-center gap-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <Star className="w-10 h-10 text-slate-300 hover:text-amber-400 transition-colors" />
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-300 text-black focus:outline-none focus:ring-2 transition-all"
                    style={{ "--tw-ring-color": "var(--theme-primary)" }}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">
                    Comment
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write your endorsement..."
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-300 text-black focus:outline-none focus:ring-2 transition-all"
                    style={{ "--tw-ring-color": "var(--theme-primary)" }}
                  />
                </div>
                <button
                  onClick={() => setShowReviewForm(false)}
                  className="w-full text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                >
                  <Send className="w-4 h-4" /> Submit Endorsement
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
