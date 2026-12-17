"use client";
import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { CARD_TEMPLATES } from "./components/templates/registry";

const CARD_BACKGROUNDS = {
  "executive-dark": "linear-gradient(135deg, #bacdea, #e6edf6)",
  "luxury-black-gold": "linear-gradient(135deg, #171512, #4a3e2a)",
  "digital-identity": "linear-gradient(135deg, #ccd9e8, #eef3f8)",
  "futuristic-interface": "linear-gradient(135deg, #07111f, #193e58)",
  "abstract-geometry": "linear-gradient(135deg, #f8d878, #f2a38c)",
  "portfolio-showcase": "linear-gradient(135deg, #242226, #544139)",
  "vibrant-gradient": "linear-gradient(135deg, #fdbb74, #e86c86)",
  "scandinavian-minimal": "linear-gradient(135deg, #e5e9df, #c8d8c8)",
  "soft-pastel": "linear-gradient(135deg, #e6d8f4, #c7ddf5)",
  "modern-monochrome": "linear-gradient(135deg, #e8e8e8, #bdbdbd)",
  "elegant-beige": "linear-gradient(135deg, #eee2d0, #d3bea4)",
};

export default function ImportedCard({ design, data, onSave, qrValue, showQr }) {
  const [modal, setModal] = useState(null);
  const [copied, setCopied] = useState(null);
  const Template = CARD_TEMPLATES.find(item => item.id === design)?.Component;
  if (!Template) return null;
  const socials = { linkedin: "", facebook: "", instagram: "", x: "", youtube: "" };
  const socialItems = (data.ecosystem_nodes || [])
    .filter(node => node.is_active && typeof node.url === "string" && node.url.trim())
    .map((node, index) => ({ key: String(node.id ?? index), label: node.social_media?.name || "Social link", icon: node.social_media?.icon || "", url: node.url.trim() }));
  const profile = { fullName: data.name || data.username || "", designation: data.executive_title || "", companyName: data.organization || "", bio: data.professional_narrative || "", avatarUrl: data.profile_image || "", logoUrl: data.organization_logo || data.company_logo || "", displayMedia: "avatar", coverUrl: data.show_cover_photo !== false ? (data.cover_image || "") : "", email: data.email || "", phone: data.phone_number || "", website: data.website_url || "", address: data.address || "", whatsapp: data.whatsapp_number || "", verified: Boolean(data.email_verified_at), socials, socialItems };
  const share = async () => { try { if (navigator.share) await navigator.share({ title: profile.fullName, url: qrValue }); else { await navigator.clipboard.writeText(qrValue); setModal("copied"); } } catch (error) { if (error.name !== "AbortError") setModal("share"); } };
  const actions = { showQr, onSaveContact: onSave, onShareProfile: share, onOpenQr: () => setModal("qr"), onCopyValue: async (label, value) => { try { await navigator.clipboard.writeText(value); setCopied(label); setTimeout(() => setCopied(null), 2000); } catch { setModal("share"); } }, copiedKey: copied };
  return <div className="imported-card-page" style={{ background: CARD_BACKGROUNDS[design] }}><div className="imported-card-frame"><Template profile={profile} actions={actions}/></div>{modal && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-5" onClick={() => setModal(null)}><div role="dialog" aria-modal="true" aria-label="Card sharing" className="w-full max-w-sm rounded-2xl bg-white p-6 text-center text-slate-900" onClick={event => event.stopPropagation()}><button className="float-right" onClick={() => setModal(null)} aria-label="Close">✕</button>{modal === "qr" ? <><h2 className="mb-4 text-xl font-bold">Scan this card</h2><QRCodeSVG value={qrValue} size={200} className="mx-auto" /></> : <><h2 className="text-xl font-bold">{modal === "copied" ? "Link copied" : "Share this card"}</h2><p className="mt-3 break-all">{qrValue}</p></>}</div></div>}</div>;
}
