"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  Globe,
  MessageCircle,
  UserPlus,
  MapPin,
  Building2,
  ChevronRight,
  Share2,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import { generateVCard } from "@/lib/utils";
import { getDesignStyles } from "@/lib/profileDesigns";

const DEMO_PROFILE = {
  id: "demo",
  name: "Alex Thomson",
  executive_title: "Director",
  organization: "Property Acme",
  address: "Acme LTD.\n1111 AW Amsterdam, The Netherlands",
  professional_narrative: "",
  phone_number: "+31 6 11019214",
  email: "hello@acme.com",
  profile_image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=400&q=80",
  cover_image:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80",
  ecosystem_nodes: [
    { id: 1, is_active: true, url: "www.acmenet.com", social_media: { icon: "fas fa-globe" } },
  ],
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

export default function DemoProfilePage() {
  const [isSaving, setIsSaving] = useState(false);
  const [profileData] = useState(DEMO_PROFILE);
  const kevinMono = getDesignStyles("kevin-mono");

  const {
    name,
    executive_title,
    organization,
    address,
    professional_narrative,
    phone_number,
    email,
    profile_image,
    ecosystem_nodes,
  } = profileData;

  const handleSaveContact = () => {
    setIsSaving(true);
    generateVCard(profileData);
    setTimeout(() => setIsSaving(false), 2000);
  };

  const activeNodes = ecosystem_nodes?.filter((node) => node.is_active) || [];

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
  ].filter((l) => l.value);

  return (
    <div className={`min-h-screen ${kevinMono.mainBg} ${kevinMono.textPrimary} selection:bg-white/20`}>
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-24 h-80 w-80 rounded-full bg-slate-500/20 blur-[110px]" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-slate-400/15 blur-[120px]" />
      </div>

      <div className="relative max-w-md mx-auto px-4 sm:px-6 pt-6 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          className={`overflow-hidden ${kevinMono.profileCardRounding} border ${kevinMono.profileCardBorder} ${kevinMono.cardBg} shadow-[0_26px_80px_rgba(0,0,0,0.55)]`}
        >
          <div className="relative h-[430px]">
            <img
              src={profile_image}
              alt={`${name} cover`}
              className="absolute inset-0 h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/35 to-black/88" />

            <button
              onClick={() => navigator.clipboard.writeText(window.location.href)}
              className="absolute right-4 top-4 z-20 h-10 w-10 rounded-md border border-white/40 bg-black/30 backdrop-blur flex items-center justify-center"
            >
              <Share2 className="h-4 w-4 text-white" />
            </button>

            <div className="absolute inset-x-0 bottom-0 z-10 p-8">
              <h1 className="text-[52px] leading-[0.9] font-black uppercase tracking-tight">{name}</h1>
              <p className="mt-2 text-2xl font-semibold text-white/90">{executive_title}</p>

              <div className="mt-3 flex items-center gap-2 text-sm font-medium text-white/85">
                {organization && (
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-4 w-4" />
                    {organization}
                  </span>
                )}
                {organization && address && <span className="text-white/50">•</span>}
                {address && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {address}
                  </span>
                )}
              </div>

              <div className="absolute right-8 bottom-5 h-14 w-14 rounded-full border-4 border-white/90 bg-slate-700 overflow-hidden shadow-lg">
                <span className="h-full w-full flex items-center justify-center text-xl font-black uppercase text-white">
                  {(name || "?").trim().charAt(0)}
                </span>
              </div>
            </div>
          </div>

          <div className="px-6 pb-6 bg-slate-950">
            <div className={`rounded-[26px] border ${kevinMono.contactCardBorder} ${kevinMono.contactCardBg} p-5`}>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.24em] text-slate-300 text-center mb-4">
                Direct Contact
              </h3>

              {contactLinks.length > 0 && (
                <div className="grid grid-cols-1 gap-3">
                  {contactLinks.map((link) => (
                    <motion.a
                      key={link.key}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 4 }}
                      className={`group flex items-center gap-4 rounded-3xl border ${kevinMono.contactCardBorder} ${kevinMono.contactCardBg} ${kevinMono.contactCardHover} px-4 py-4`}
                    >
                      <div className="h-11 w-11 rounded-xl bg-white text-black flex items-center justify-center">
                        {link.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-[11px] font-bold uppercase tracking-[0.16em] ${kevinMono.textSecondary}`}>{link.label}</p>
                        <p className="text-[24px] leading-tight font-black tracking-tight text-white truncate">{link.value}</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-white/40 group-hover:text-white/75 transition-colors" />
                    </motion.a>
                  ))}
                </div>
              )}

              {activeNodes.length > 0 && (
                <div className="mt-5 flex justify-center gap-3 flex-wrap">
                  {activeNodes.map((node) => (
                    <motion.a
                      key={node.id}
                      href={node.url.startsWith("http") ? node.url : `https://${node.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3 }}
                      className={`h-11 w-11 rounded-xl border ${kevinMono.contactCardBorder} ${kevinMono.contactCardBg} ${kevinMono.contactCardHover} ${kevinMono.textPrimary} flex items-center justify-center`}
                      title={`${node.social_media?.name || "Social Link"}: ${node.url}`}
                    >
                      <SocialIcon icon={node.social_media?.icon} />
                    </motion.a>
                  ))}
                </div>
              )}

              <div className="mt-5 grid grid-cols-1 gap-3">
                <motion.a
                  whileTap={{ scale: 0.98 }}
                  href={phone_number ? `https://wa.me/${phone_number}` : "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full rounded-2xl border border-slate-600 bg-slate-700 px-4 py-3 font-bold text-white text-center ${
                    !phone_number ? "pointer-events-none opacity-60" : ""
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Instant Message
                  </span>
                </motion.a>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                  className="w-full rounded-2xl border border-slate-600 bg-slate-800 px-4 py-3 font-bold text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <Share2 className="h-4 w-4" />
                    Share Profile
                  </span>
                </motion.button>
              </div>
            </div>

            {professional_narrative && (
              <p className="mt-4 text-sm leading-relaxed text-white/70">{professional_narrative}</p>
            )}
          </div>
        </motion.div>
      </div>

      <div className="fixed bottom-8 left-0 right-0 px-6 z-40 sm:hidden">
        <motion.button
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSaveContact}
          className="w-full text-white py-5 rounded-[24px] font-bold shadow-[0_20px_50px_rgba(0,0,0,0.45)] flex items-center justify-center gap-3 bg-slate-700"
        >
          {isSaving ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span>Contact Ready</span>
            </>
          ) : (
            <>
              <UserPlus className="w-5 h-5" />
              <span>Save to Contacts</span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
