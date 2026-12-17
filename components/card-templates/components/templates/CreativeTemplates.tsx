import React from 'react';
import ProfileImage from '@/src/components/ProfileImage';
import {
  ArrowUpRight,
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

/* 13. ABSTRACT GEOMETRY — Arch-framed portrait amidst cobalt, ochre, and deep navy SVG geometric blocks */
export const AbstractGeometryTemplate: React.FC<CardTemplateProps> = ({ profile, actions }) => {
  const socials = getActiveSocials(profile);
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const webUrl = formatWebsiteUrl(profile.website);

  return (
    <div className="min-h-full bg-[#F8F6F2] text-[#14213D] flex flex-col justify-between overflow-hidden">
      {/* Geometric SVG Art Canvas Top */}
      <div className="relative bg-[#14213D] text-white pt-5 pb-8 px-6 overflow-hidden">
        <svg viewBox="0 0 360 180" className="pointer-events-none absolute inset-0 w-full h-full object-cover" aria-hidden="true">
          <circle cx="320" cy="30" r="70" fill="#FCA311" opacity="0.88" />
          <path d="M0 180 L0 85 A95 95 0 0 1 95 180 Z" fill="#2563EB" opacity="0.7" />
          <rect x="240" y="110" width="90" height="70" fill="#E63946" opacity="0.75" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-xs">
          <span className="font-semibold tracking-wide text-amber-300"><CompanyBrand profile={profile} /></span>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={actions.onOpenQr} className="p-1.5 rounded-lg bg-black/25 hover:bg-black/40" aria-label="QR Code">
              <QrCode className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Arch-Shaped Portrait */}
        <div className="relative z-10 mt-4 flex flex-col items-center text-center">
          <ProfileMedia
            profile={profile}
            className="w-24 h-28 rounded-t-full rounded-b-lg border-4 border-[#F8F6F2] shadow-lg"
            fallbackBg="bg-[#2563EB]"
          />
          <div className="mt-3 flex items-center gap-1.5">
            <h2 className="font-geometric text-2xl font-bold text-white">{profile.fullName}</h2>
            {profile.verified && <VerifiedSeal className="w-4 h-4 text-[#FCA311]" />}
          </div>
          <p className="text-xs text-slate-200 mt-0.5">{profile.designation}</p>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs text-slate-600 leading-relaxed text-center">{profile.bio}</p>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="col-span-2 flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 hover:border-[#2563EB] transition">
                <span className="w-7 h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <span className="truncate font-medium">{profile.email}</span>
              </a>
            )}
            {profile.phone && (
              <a href={`tel:${profile.phone}`} className="flex items-center gap-2 p-3 rounded-xl bg-white border border-slate-200 hover:border-[#FCA311] transition">
                <span className="w-7 h-7 rounded-tl-xl rounded-br-xl bg-[#FCA311] text-[#14213D] flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span className="truncate font-mono-tabular font-medium">{profile.phone}</span>
              </a>
            )}
            {waUrl && (
              <a href={waUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-3 rounded-xl bg-white border border-slate-200 hover:border-[#E63946] transition">
                <span className="w-7 h-7 rounded-tr-xl rounded-bl-xl bg-[#E63946] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-3.5 h-3.5" />
                </span>
                <span className="truncate font-medium">WhatsApp</span>
              </a>
            )}
            {webUrl && (
              <a href={webUrl} target="_blank" rel="noreferrer" className="col-span-2 flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 hover:border-[#14213D] transition">
                <span className="w-7 h-7 rounded-md bg-[#14213D] text-white flex items-center justify-center shrink-0">
                  <Globe className="w-3.5 h-3.5" />
                </span>
                <span className="truncate font-medium">{displayWebsiteHost(profile.website)}</span>
              </a>
            )}
            {profile.address && (
              <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="col-span-2 flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 hover:border-[#14213D] transition">
                <span className="w-7 h-7 rounded-full bg-slate-200 text-[#14213D] flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span className="truncate font-medium">{profile.address}</span>
              </a>
            )}
          </div>

          {actions.showQr && (
            <div className="mt-3">
              <EmbeddedQrBlock
                profile={profile}
                templateId="abstract-geometry"
                onOpenQr={actions.onOpenQr}
                containerClassName="p-3 rounded-xl bg-white border border-slate-200 hover:border-[#2563EB]"
                actionClassName="text-[10px] font-bold text-[#2563EB] mt-1.5 inline-block"
                qrDark="#14213D"
              />
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {socials.map((s) => (
              <a
                key={s.key}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-[#14213D] hover:bg-[#14213D] hover:text-white flex items-center justify-center transition"
              >
                <SocialBrandIcon platform={s.platform} icon={s.icon} className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={actions.onSaveContact}
              className="min-h-[42px] rounded-xl bg-[#14213D] hover:bg-[#1E3158] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Save Contact</span>
            </button>
            <button
              type="button"
              onClick={actions.onShareProfile}
              className="min-h-[42px] rounded-xl bg-[#FCA311] hover:brightness-95 text-[#14213D] font-bold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 14. PORTFOLIO SHOWCASE — Full-bleed edge-to-edge portrait hero with bottom scrim & floating studio deck */
export const PortfolioShowcaseTemplate: React.FC<CardTemplateProps> = ({ profile, actions }) => {
  const socials = getActiveSocials(profile);
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const webUrl = formatWebsiteUrl(profile.website);

  return (
    <div className="min-h-full bg-[#111113] text-zinc-100 flex flex-col">
      {/* Large Full-Bleed Portrait / Visual Showcase */}
      <div className="relative h-60 w-full overflow-hidden">
        {profile.coverUrl ? <ProfileImage src={profile.coverUrl} alt="" className="w-full h-full object-cover" fallback={<ProfileMedia profile={profile} className="w-full h-full" imgClassName="w-full h-full object-cover object-top" fallbackBg="bg-zinc-900" />} /> : <ProfileMedia profile={profile} className="w-full h-full" imgClassName="w-full h-full object-cover object-top" fallbackBg="bg-zinc-900" />}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-[#111113]/45 to-black/25" />

        {/* Top Floating Controls */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="text-xs font-medium text-white/90 bg-black/45 backdrop-blur-md px-3 py-1.5 rounded-lg">
            <CompanyBrand profile={profile} />
          </span>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={actions.onOpenQr} className="p-2 rounded-lg bg-black/45 backdrop-blur-md text-white hover:bg-black/70" aria-label="QR Code">
              <QrCode className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Overlay Headline */}
        <div className="absolute bottom-4 left-5 right-5 flex items-center gap-4">
          <ProfileMedia
            profile={profile}
            className="h-20 w-20 shrink-0 rounded-full ring-4 ring-white/35 shadow-xl"
            fallbackBg="bg-zinc-800"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white leading-tight">
                {profile.fullName}
              </h2>
              {profile.verified && <VerifiedSeal className="w-4 h-4 shrink-0 text-amber-400" />}
            </div>
            <p className="text-xs text-zinc-300 mt-0.5">{profile.designation}</p>
          </div>
        </div>
      </div>

      {/* Studio Gallery Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs leading-relaxed text-zinc-400">{profile.bio}</p>

          {/* Horizontal Action Strip */}
          <div className="mt-4 grid grid-cols-2 min-[360px]:grid-cols-4 gap-2 text-center">
            <a href={`mailto:${profile.email}`} className="py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-400/60 flex flex-col items-center gap-1 text-[10px] text-zinc-300 transition">
              <Mail className="w-4 h-4 text-amber-400" />
              <span>Mail</span>
            </a>
            <a href={`tel:${profile.phone}`} className="py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-400/60 flex flex-col items-center gap-1 text-[10px] text-zinc-300 transition">
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call</span>
            </a>
            <a href={waUrl || '#'} target="_blank" rel="noreferrer" className="py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-400/60 flex flex-col items-center gap-1 text-[10px] text-zinc-300 transition">
              <MessageCircle className="w-4 h-4 text-amber-400" />
              <span>Chat</span>
            </a>
            <a href={webUrl || '#'} target="_blank" rel="noreferrer" className="py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-400/60 flex flex-col items-center gap-1 text-[10px] text-zinc-300 transition">
              <Globe className="w-4 h-4 text-amber-400" />
              <span>Work</span>
            </a>
          </div>

          <div className="mt-4 space-y-2 text-xs text-zinc-300">
            {profile.email && (
              <div className="flex items-center justify-between py-2 border-b border-zinc-800/80">
                <span className="text-zinc-500">Email</span>
                <a href={`mailto:${profile.email}`} className="hover:text-amber-300 truncate max-w-[200px]">{profile.email}</a>
              </div>
            )}
            {profile.phone && (
              <div className="flex items-center justify-between py-2 border-b border-zinc-800/80">
                <span className="text-zinc-500">Phone</span>
                <a href={`tel:${profile.phone}`} className="font-mono-tabular hover:text-amber-300">{profile.phone}</a>
              </div>
            )}
            {profile.address && (
              <div className="flex items-center justify-between py-2 border-b border-zinc-800/80">
                <span className="text-zinc-500">Location</span>
                <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="hover:text-amber-300 truncate max-w-[200px] text-right">{profile.address}</a>
              </div>
            )}
          </div>

          {actions.showQr && (
            <div className="mt-3">
              <EmbeddedQrBlock
                profile={profile}
                templateId="portfolio-showcase"
                onOpenQr={actions.onOpenQr}
                containerClassName="p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-400/60"
                titleClassName="text-xs font-semibold text-white"
                subtitleClassName="text-[10px] text-zinc-400 mt-0.5"
                actionClassName="text-[10px] font-semibold text-amber-400 mt-1.5 inline-block"
                qrWrapperClassName="p-1 rounded-lg bg-white shrink-0"
                qrDark="#111113"
              />
            </div>
          )}
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {socials.map((s) => (
              <a
                key={s.key}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 hover:border-amber-400 text-zinc-300 hover:text-amber-400 flex items-center justify-center transition"
              >
                <SocialBrandIcon platform={s.platform} icon={s.icon} className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={actions.onSaveContact}
              className="min-h-[42px] rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Save Contact</span>
            </button>
            <button
              type="button"
              onClick={actions.onShareProfile}
              className="min-h-[42px] rounded-xl bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 15. VIBRANT GRADIENT — Sunset tangerine-to-rose silk canvas with high-contrast dark obsidian action dock */
export const VibrantGradientTemplate: React.FC<CardTemplateProps> = ({ profile, actions }) => {
  const socials = getActiveSocials(profile);
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const webUrl = formatWebsiteUrl(profile.website);

  return (
    <div
      className="min-h-full p-5 text-white flex flex-col justify-between"
      style={{
        background: 'linear-gradient(155deg, #F97316 0%, #E11D48 52%, #7C3AED 100%)',
      }}
    >
      <div>
        <div className="flex items-center justify-between text-xs text-white/90">
          <span className="font-semibold tracking-wide"><CompanyBrand profile={profile} /></span>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={actions.onOpenQr} className="p-2 rounded-full bg-black/20 hover:bg-black/35" aria-label="QR Code">
              <QrCode className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Diagonal Identity Lockup */}
        <div className="mt-5 flex items-center gap-4">
          <ProfileMedia
            profile={profile}
            className="w-20 h-20 rounded-full ring-4 ring-white/35 shadow-xl shrink-0"
            fallbackBg="bg-rose-900"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="font-geometric text-2xl font-extrabold tracking-tight text-white leading-tight">
                {profile.fullName}
              </h2>
              {profile.verified && <VerifiedSeal className="w-4 h-4 text-white shrink-0" />}
            </div>
            <p className="text-xs font-medium text-white/90 mt-0.5">{profile.designation}</p>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-white/95">{profile.bio}</p>

        {/* High-Contrast Dark Obsidian Interactive Cards */}
        <div className="mt-5 space-y-2 text-xs">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="flex items-center justify-between p-3.5 rounded-2xl bg-[#111827]/90 hover:bg-[#111827] text-white shadow-sm transition">
              <span className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <span className="truncate">{profile.email}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/60 shrink-0" />
            </a>
          )}
          {profile.phone && (
            <a href={`tel:${profile.phone}`} className="flex items-center justify-between p-3.5 rounded-2xl bg-[#111827]/90 hover:bg-[#111827] text-white shadow-sm transition">
              <span className="flex items-center gap-2.5 min-w-0">
                <Phone className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="truncate font-mono-tabular">{profile.phone}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/60 shrink-0" />
            </a>
          )}
          {waUrl && (
            <a href={waUrl} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3.5 rounded-2xl bg-[#111827]/90 hover:bg-[#111827] text-white shadow-sm transition">
              <span className="flex items-center gap-2.5 min-w-0">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="truncate">WhatsApp · {profile.whatsapp}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/60 shrink-0" />
            </a>
          )}
          {webUrl && (
            <a href={webUrl} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3.5 rounded-2xl bg-[#111827]/90 hover:bg-[#111827] text-white shadow-sm transition">
              <span className="flex items-center gap-2.5 min-w-0">
                <Globe className="w-4 h-4 text-violet-400 shrink-0" />
                <span className="truncate">{displayWebsiteHost(profile.website)}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/60 shrink-0" />
            </a>
          )}
          {profile.address && (
            <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3.5 rounded-2xl bg-[#111827]/90 hover:bg-[#111827] text-white shadow-sm transition">
              <span className="flex items-center gap-2.5 min-w-0">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="truncate">{profile.address}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/60 shrink-0" />
            </a>
          )}
        </div>

        {actions.showQr && (
          <div className="mt-3">
            <EmbeddedQrBlock
              profile={profile}
              templateId="vibrant-gradient"
              onOpenQr={actions.onOpenQr}
              containerClassName="p-3 rounded-2xl bg-[#111827]/90 hover:bg-[#111827] text-white shadow-sm"
              titleClassName="text-xs font-semibold text-white"
              subtitleClassName="text-[10px] text-white/70 mt-0.5"
              actionClassName="text-[10px] font-semibold text-orange-400 mt-1.5 inline-block"
              qrWrapperClassName="p-1 rounded-xl bg-white shrink-0"
              qrDark="#111827"
            />
          </div>
        )}
      </div>

      {/* Bottom Dock */}
      <div className="mt-5 space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {socials.map((s) => (
            <a
              key={s.key}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="w-9 h-9 rounded-full bg-black/25 hover:bg-black/45 text-white flex items-center justify-center transition"
            >
              <SocialBrandIcon platform={s.platform} icon={s.icon} className="w-4 h-4" />
            </a>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={actions.onSaveContact}
            className="min-h-[42px] rounded-2xl bg-white text-[#111827] font-bold text-xs flex items-center justify-center gap-1.5 shadow-md hover:bg-orange-50 transition"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Save Contact</span>
          </button>
          <button
            type="button"
            onClick={actions.onShareProfile}
            className="min-h-[42px] rounded-2xl bg-[#111827] text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-md hover:bg-black transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};
