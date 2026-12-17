import React from 'react';
import ProfileImage from '@/src/components/ProfileImage';
import {
  Check,
  Copy,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  Share2,
  UserPlus,
} from 'lucide-react';
import { CardTemplateProps } from '../../types/card';
import {
  displayWebsiteHost,
  formatMapUrl,
  formatWebsiteUrl,
  formatWhatsAppUrl,
} from '../../utils/cardActions';
import { CompanyBrand, getActiveSocials, ProfileMedia, SocialBrandIcon, VerifiedSeal } from '../common/CardMedia';
import { EmbeddedQrBlock } from '../common/EmbeddedQrBlock';

/* 1. LUXURY BLACK & GOLD — Obsidian matte canvas, champagne gold filigree, centered crest */
export const LuxuryBlackGoldTemplate: React.FC<CardTemplateProps> = ({ profile, actions }) => {
  const socials = getActiveSocials(profile);
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const webUrl = formatWebsiteUrl(profile.website);

  return (
    <div className="relative min-h-full bg-[#0A0A0C] text-[#F5EFE6] p-6 flex flex-col justify-between overflow-hidden">
      {/* Subtle architectural corner rules */}
      <div className="pointer-events-none absolute inset-3 border border-[#D4AF37]/25" />
      <div className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]" />
      <div className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]" />
      <div className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]" />
      <div className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]" />

      <div className="relative z-10 flex flex-col items-center text-center pt-4">
        {/* Double gold-ring portrait */}
        <div className="relative p-1.5 rounded-full border border-[#D4AF37]/60 bg-[#141418]">
          <ProfileMedia
            profile={profile}
            className="w-24 h-24 rounded-full border border-[#D4AF37]"
            fallbackBg="bg-[#1A1A20]"
            fallbackText="text-[#D4AF37]"
          />
        </div>

        <p className="mt-4 text-[11px] tracking-[0.26em] uppercase text-[#D4AF37] font-medium">
          <CompanyBrand profile={profile} />
        </p>

        <div className="mt-2 flex items-center justify-center gap-1.5">
          <h2 className="font-serif-luxury text-3xl font-semibold tracking-wide text-[#FBF7F0]">
            {profile.fullName}
          </h2>
          {profile.verified && <VerifiedSeal className="w-4 h-4 text-[#D4AF37]" />}
        </div>

        <p className="mt-1 text-xs text-[#C8BEB0] tracking-wide">{profile.designation}</p>

        <div className="my-4 w-16 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

        <p className="text-xs leading-relaxed text-[#A8A095] max-w-[280px]">{profile.bio}</p>

        {/* Primary Luxury Actions */}
        <div className="mt-5 w-full grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={actions.onSaveContact}
            className="min-h-[42px] px-3 py-2 bg-gradient-to-r from-[#C69C2E] via-[#E2C263] to-[#C69C2E] text-[#0A0A0C] font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 hover:brightness-105 transition"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Save Contact</span>
          </button>
          <button
            type="button"
            onClick={actions.onShareProfile}
            className="min-h-[42px] px-3 py-2 border border-[#D4AF37]/60 text-[#E5C975] font-medium text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 hover:bg-[#D4AF37]/10 transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>

        {/* Contact Lines */}
        <div className="mt-5 w-full divide-y divide-[#D4AF37]/15 border-y border-[#D4AF37]/15 text-left">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="flex items-center justify-between py-2.5 text-xs hover:text-[#E2C263] transition-colors">
              <span className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="truncate">{profile.email}</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#8B8378]">Mail</span>
            </a>
          )}
          {profile.phone && (
            <a href={`tel:${profile.phone}`} className="flex items-center justify-between py-2.5 text-xs hover:text-[#E2C263] transition-colors">
              <span className="flex items-center gap-2.5 min-w-0">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="truncate font-mono-tabular">{profile.phone}</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#8B8378]">Call</span>
            </a>
          )}
          {waUrl && (
            <a href={waUrl} target="_blank" rel="noreferrer" className="flex items-center justify-between py-2.5 text-xs hover:text-[#E2C263] transition-colors">
              <span className="flex items-center gap-2.5 min-w-0">
                <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="truncate">{profile.whatsapp}</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#8B8378]">WhatsApp</span>
            </a>
          )}
          {webUrl && (
            <a href={webUrl} target="_blank" rel="noreferrer" className="flex items-center justify-between py-2.5 text-xs hover:text-[#E2C263] transition-colors">
              <span className="flex items-center gap-2.5 min-w-0">
                <Globe className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="truncate">{displayWebsiteHost(profile.website)}</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#8B8378]">Web</span>
            </a>
          )}
          {profile.address && (
            <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="flex items-center justify-between py-2.5 text-xs hover:text-[#E2C263] transition-colors">
              <span className="flex items-center gap-2.5 min-w-0">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="truncate">{profile.address}</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#8B8378]">Map</span>
            </a>
          )}
        </div>

        {actions.showQr && (
          <div className="mt-4 w-full">
            <EmbeddedQrBlock
              profile={profile}
              templateId="luxury-black-gold"
              onOpenQr={actions.onOpenQr}
              containerClassName="p-3 border border-[#D4AF37]/30 bg-[#121216] hover:border-[#D4AF37]"
              titleClassName="text-xs font-serif-luxury text-[#FBF7F0] tracking-wide"
              subtitleClassName="text-[10px] text-[#A8A095] mt-0.5"
              actionLabel="Tap to Enlarge"
              actionClassName="text-[10px] uppercase tracking-widest text-[#D4AF37] mt-1.5 inline-block"
              qrWrapperClassName="p-1 bg-[#FBF7F0] border border-[#D4AF37] shrink-0"
              qrDark="#0A0A0C"
              qrLight="#FBF7F0"
            />
          </div>
        )}
      </div>

      {/* Footer Socials + QR */}
      <div className="relative z-10 pt-5 pb-2 flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.key}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="w-8 h-8 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0C] transition-colors"
            >
              <SocialBrandIcon platform={s.platform} icon={s.icon} className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={actions.onOpenQr}
            aria-label="Open QR Code"
            className="w-8 h-8 border border-[#D4AF37]/30 flex items-center justify-center text-[#E2C263] hover:bg-[#D4AF37]/15"
          >
            <QrCode className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* 2. EXECUTIVE DARK — Inspired by reference aesthetic: Deep midnight navy skyline top, curved crisp white sheet, circular cobalt quick actions */
export const ExecutiveDarkTemplate: React.FC<CardTemplateProps> = ({ profile, actions }) => {
  const socials = getActiveSocials(profile);
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const webUrl = formatWebsiteUrl(profile.website);

  return (
    <div className="min-h-full bg-[#F1F5F9] text-slate-900 flex flex-col">
      {/* Dark navy top canvas */}
      <div className="relative bg-[#071836] text-white pt-6 pb-9 px-5 text-center overflow-hidden">
        {profile.coverUrl && (
          <ProfileImage src={profile.coverUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
        )}
        <div className={`absolute inset-0 bg-gradient-to-b ${profile.coverUrl ? 'from-[#071836]/45 via-[#071836]/40 to-[#071836]/80' : 'from-[#071836]/75 via-[#071836]/85 to-[#071836]'}`} />

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-3 text-[11px] text-blue-200/80">
            <span className="font-medium tracking-wide"><CompanyBrand profile={profile} /></span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={actions.onOpenQr}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
                aria-label="Show QR code"
              >
                <QrCode className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <ProfileMedia
            profile={profile}
            className="w-20 h-20 rounded-full ring-4 ring-white/15 shadow-lg"
            fallbackBg="bg-blue-900"
          />

          <div className="mt-3 flex items-center justify-center gap-1.5">
            <h2 className="font-display text-xl font-bold tracking-tight text-white">
              {profile.fullName}
            </h2>
            {profile.verified && <VerifiedSeal className="w-4 h-4 text-[#2563EB] bg-white rounded-full p-0.5" />}
          </div>
          <p className="text-xs text-blue-100/80 mt-0.5">{profile.designation}</p>
        </div>
      </div>

      {/* Overlapping curved crisp white sheet */}
      <div className="relative -mt-4 bg-white rounded-t-[26px] flex-1 px-4 pt-5 pb-6 flex flex-col gap-4">
        {/* 5 Circular Quick Actions */}
        <div className="grid grid-cols-3 min-[360px]:grid-cols-5 gap-1.5 text-center">
          <a href={`mailto:${profile.email}`} className="flex flex-col items-center gap-1 group">
            <span className="w-10 h-10 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shadow-sm group-hover:bg-[#1E40AF] transition">
              <Mail className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-medium text-slate-600">Email</span>
          </a>
          <a href={`tel:${profile.phone}`} className="flex flex-col items-center gap-1 group">
            <span className="w-10 h-10 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shadow-sm group-hover:bg-[#1E40AF] transition">
              <Phone className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-medium text-slate-600">Call</span>
          </a>
          <a href={waUrl || '#'} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 group">
            <span className="w-10 h-10 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shadow-sm group-hover:bg-[#1E40AF] transition">
              <MessageCircle className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-medium text-slate-600">Message</span>
          </a>
          <a href={webUrl || '#'} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 group">
            <span className="w-10 h-10 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shadow-sm group-hover:bg-[#1E40AF] transition">
              <Globe className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-medium text-slate-600">Website</span>
          </a>
          <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 group">
            <span className="w-10 h-10 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shadow-sm group-hover:bg-[#1E40AF] transition">
              <MapPin className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-medium text-slate-600">Location</span>
          </a>
        </div>

        {/* Contact Details Panel with Copy */}
        <div className="border border-slate-200 rounded-2xl p-3.5 bg-slate-50/70">
          <p className="text-xs font-semibold text-slate-900 mb-2">Contact</p>
          <div className="space-y-2.5 text-xs text-slate-700">
            {profile.email && (
              <div className="flex items-center justify-between gap-2">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-2 min-w-0 hover:text-[#1D4ED8]">
                  <Mail className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => actions.onCopyValue('email', profile.email)}
                  className="text-slate-400 hover:text-slate-700 p-1"
                  aria-label="Copy email"
                >
                  {actions.copiedKey === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            )}
            {profile.phone && (
              <div className="flex items-center justify-between gap-2">
                <a href={`tel:${profile.phone}`} className="flex items-center gap-2 min-w-0 hover:text-[#1D4ED8]">
                  <Phone className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                  <span className="truncate font-mono-tabular">{profile.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => actions.onCopyValue('phone', profile.phone)}
                  className="text-slate-400 hover:text-slate-700 p-1"
                  aria-label="Copy phone"
                >
                  {actions.copiedKey === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            )}
            {profile.website && (
              <div className="flex items-center justify-between gap-2">
                <a href={webUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 min-w-0 hover:text-[#1D4ED8]">
                  <Globe className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                  <span className="truncate">{displayWebsiteHost(profile.website)}</span>
                </a>
                <button
                  type="button"
                  onClick={() => actions.onCopyValue('website', profile.website)}
                  className="text-slate-400 hover:text-slate-700 p-1"
                  aria-label="Copy website"
                >
                  {actions.copiedKey === 'website' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            )}
            {profile.address && (
              <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="flex items-center gap-2 min-w-0 hover:text-[#1D4ED8]">
                <MapPin className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                <span className="truncate">{profile.address}</span>
              </a>
            )}
          </div>
        </div>

        {/* Bio & Primary CTA */}
        <div className="border border-slate-200 rounded-2xl p-3.5">
          <p className="text-xs font-semibold text-slate-900">About</p>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">{profile.bio}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={actions.onSaveContact}
              className="min-h-[40px] rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Save Contact</span>
            </button>
            <button
              type="button"
              onClick={actions.onShareProfile}
              className="min-h-[40px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Card</span>
            </button>
          </div>
        </div>

        {actions.showQr && (
          <EmbeddedQrBlock
            profile={profile}
            templateId="executive-dark"
            onOpenQr={actions.onOpenQr}
            containerClassName="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/80 hover:border-blue-300"
            titleClassName="text-xs font-semibold text-slate-900"
            subtitleClassName="text-[10px] text-slate-500 mt-0.5"
            actionClassName="text-[10px] font-semibold text-[#1D4ED8] mt-1.5 inline-block"
            qrDark="#071836"
          />
        )}

        {/* Connect Strip */}
        <div className="pt-1 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-slate-500">Connect with me</span>
          <div className="flex flex-wrap items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.key}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 hover:bg-[#1D4ED8] hover:text-white flex items-center justify-center transition-colors"
              >
                <SocialBrandIcon platform={s.platform} icon={s.icon} className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
