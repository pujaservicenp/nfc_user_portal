import React from 'react';
import {
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  Share2,
  UserPlus,
  Wifi,
} from 'lucide-react';
import { CardTemplateProps } from '../../types/card';
import {
  buildShareUrl,
  displayWebsiteHost,
  formatMapUrl,
  formatWebsiteUrl,
  formatWhatsAppUrl,
} from '../../utils/cardActions';
import { CompanyBrand, getActiveSocials, ProfileMedia, SocialBrandIcon, VerifiedSeal } from '../common/CardMedia';
import { EmbeddedQrBlock } from '../common/EmbeddedQrBlock';
import { QrCodeDisplay } from '../common/QrCodeDisplay';

/* 9. DIGITAL IDENTITY — Vertical Smart ID / NFC Credential Pass with embedded scannable QR on face */
export const DigitalIdentityTemplate: React.FC<CardTemplateProps> = ({ profile, actions }) => {
  const socials = getActiveSocials(profile);
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const webUrl = formatWebsiteUrl(profile.website);
  const shareUrl = typeof window !== 'undefined' ? buildShareUrl(profile, 'digital-identity') : 'https://cardcraft.studio';

  return (
    <div className="min-h-full bg-[#E8EEF5] p-4 flex flex-col justify-between text-slate-900">
      {/* Credential Card Shell */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex-1 flex flex-col justify-between">
        <div>
          {/* Lanyard slot & Smart Pass Strip */}
          <div className="bg-slate-900 text-white px-5 pt-3 pb-4">
            <div className="w-12 h-1.5 rounded-full bg-slate-700 mx-auto mb-3" />
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-[11px] tracking-wider uppercase text-sky-400">
                <CompanyBrand profile={profile} />
              </span>
              <span className="flex items-center gap-1 text-[11px] text-slate-300 font-mono-tabular">
                <Wifi className="w-3.5 h-3.5 rotate-90 text-sky-400" />
                <span>DIGITAL PASS</span>
              </span>
            </div>
          </div>

          {/* Side-by-side ID Photo & Metadata */}
          <div className="p-5 flex items-center gap-4 border-b border-slate-100">
            <ProfileMedia
              profile={profile}
              className="w-20 h-24 rounded-xl border border-slate-200 shrink-0"
              fallbackBg="bg-slate-800"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <h2 className="font-display text-lg font-bold text-slate-900 leading-tight">
                  {profile.fullName}
                </h2>
                {profile.verified && <VerifiedSeal className="w-4 h-4 text-blue-600 shrink-0" />}
              </div>
              <p className="text-xs font-medium text-blue-700 mt-1">{profile.designation}</p>
              <p className="text-[11px] text-slate-500 mt-2 line-clamp-2">{profile.bio}</p>
            </div>
          </div>

          {/* Contact Directory + Embedded Live QR */}
          <div className="p-5 grid grid-cols-1 gap-3">
            <div className="space-y-2 text-xs">
              {profile.email && (
                <a href={`mailto:${profile.email}`} className="flex items-center gap-2.5 text-slate-700 hover:text-blue-700">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </a>
              )}
              {profile.phone && (
                <a href={`tel:${profile.phone}`} className="flex items-center gap-2.5 text-slate-700 hover:text-blue-700">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate font-mono-tabular">{profile.phone}</span>
                </a>
              )}
              {waUrl && (
                <a href={waUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-slate-700 hover:text-blue-700">
                  <MessageCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">WhatsApp · {profile.whatsapp}</span>
                </a>
              )}
              {webUrl && (
                <a href={webUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-slate-700 hover:text-blue-700">
                  <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{displayWebsiteHost(profile.website)}</span>
                </a>
              )}
              {profile.address && (
                <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-slate-700 hover:text-blue-700">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{profile.address}</span>
                </a>
              )}
            </div>

            {/* Scannable Pass Barcode Box */}
            {actions.showQr && (
              <div className="mt-2 p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-slate-900">Instant Scan</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Scan QR to open digital pass</p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={actions.onOpenQr}
                      className="px-2.5 py-1 rounded-md bg-slate-900 text-white text-[10px] font-medium"
                    >
                      Enlarge QR
                    </button>
                  </div>
                </div>
                <button type="button" onClick={actions.onOpenQr} className="shrink-0 rounded-lg overflow-hidden border border-slate-200 bg-white p-1">
                  <QrCodeDisplay value={shareUrl} size={64} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Pass Footer */}
        <div className="px-5 pb-5 pt-2 space-y-3 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-7 h-7 rounded-md bg-slate-100 text-slate-700 hover:bg-slate-900 hover:text-white flex items-center justify-center transition"
                >
                  <SocialBrandIcon platform={s.platform} icon={s.icon} className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={actions.onShareProfile}
              className="text-xs font-semibold text-blue-700 hover:underline flex items-center gap-1"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>
          <button
            type="button"
            onClick={actions.onSaveContact}
            className="w-full min-h-[42px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Add to Contacts</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* 10. FUTURISTIC INTERFACE — Titanium Spatial OS HUD with orbital rings and modular bento tiles */
export const FuturisticInterfaceTemplate: React.FC<CardTemplateProps> = ({ profile, actions }) => {
  const socials = getActiveSocials(profile);
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const webUrl = formatWebsiteUrl(profile.website);

  return (
    <div className="min-h-full bg-[#090D16] text-slate-100 p-5 flex flex-col justify-between relative overflow-hidden">
      {/* Subtle Orbital Ring SVG */}
      <svg
        viewBox="0 0 320 320"
        className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-80 h-80 opacity-20"
        aria-hidden="true"
      >
        <circle cx="160" cy="160" r="110" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="160" cy="160" r="145" fill="none" stroke="#818CF8" strokeWidth="1" />
      </svg>

      <div className="relative z-10">
        {/* Top Control Header */}
        <div className="flex items-center justify-between text-[11px] font-mono-tabular text-sky-300/80">
          <span><CompanyBrand profile={profile} /></span>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={actions.onOpenQr} className="px-2 py-1 rounded bg-slate-800/80 border border-slate-700 hover:border-sky-400 text-sky-300" aria-label="QR Code">
              <QrCode className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Centered Orbital Avatar */}
        <div className="mt-4 flex flex-col items-center text-center">
          <div className="p-1.5 rounded-full border border-sky-400/40 bg-slate-900/90 shadow-[0_0_24px_rgba(56,189,248,0.18)]">
            <ProfileMedia
              profile={profile}
              className="w-20 h-20 rounded-full"
              fallbackBg="bg-slate-800"
            />
          </div>
          <div className="mt-3 flex items-center gap-1.5">
            <h2 className="font-geometric text-xl font-bold tracking-tight text-white">
              {profile.fullName}
            </h2>
            {profile.verified && <VerifiedSeal className="w-4 h-4 text-sky-400" />}
          </div>
          <p className="text-xs text-sky-300 mt-0.5">{profile.designation}</p>
          <p className="mt-2.5 text-xs text-slate-400 leading-relaxed max-w-[280px]">{profile.bio}</p>
        </div>

        {/* Modular Bento Tiles */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="col-span-2 rounded-xl bg-[#111827] border border-slate-800 hover:border-sky-500/60 p-3 flex items-center justify-between transition">
              <div className="min-w-0">
                <span className="text-[10px] font-mono-tabular uppercase text-slate-400">Mail Node</span>
                <p className="text-xs font-medium text-white truncate mt-0.5">{profile.email}</p>
              </div>
              <Mail className="w-4 h-4 text-sky-400 shrink-0" />
            </a>
          )}
          {profile.phone && (
            <a href={`tel:${profile.phone}`} className="rounded-xl bg-[#111827] border border-slate-800 hover:border-sky-500/60 p-3 transition">
              <span className="text-[10px] font-mono-tabular uppercase text-slate-400 flex items-center gap-1">
                <Phone className="w-3 h-3 text-sky-400" /> Voice
              </span>
              <p className="text-xs font-medium text-white truncate mt-1 font-mono-tabular">{profile.phone}</p>
            </a>
          )}
          {waUrl && (
            <a href={waUrl} target="_blank" rel="noreferrer" className="rounded-xl bg-[#111827] border border-slate-800 hover:border-sky-500/60 p-3 transition">
              <span className="text-[10px] font-mono-tabular uppercase text-slate-400 flex items-center gap-1">
                <MessageCircle className="w-3 h-3 text-indigo-400" /> Direct
              </span>
              <p className="text-xs font-medium text-white truncate mt-1">WhatsApp</p>
            </a>
          )}
          {webUrl && (
            <a href={webUrl} target="_blank" rel="noreferrer" className="col-span-2 rounded-xl bg-[#111827] border border-slate-800 hover:border-sky-500/60 p-3 flex items-center justify-between transition">
              <div className="min-w-0">
                <span className="text-[10px] font-mono-tabular uppercase text-slate-400">Domain</span>
                <p className="text-xs font-medium text-white truncate mt-0.5">{displayWebsiteHost(profile.website)}</p>
              </div>
              <Globe className="w-4 h-4 text-sky-400 shrink-0" />
            </a>
          )}
          {profile.address && (
            <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="col-span-2 rounded-xl bg-[#111827] border border-slate-800 hover:border-sky-500/60 p-3 flex items-center justify-between transition">
              <div className="min-w-0">
                <span className="text-[10px] font-mono-tabular uppercase text-slate-400">Coordinates</span>
                <p className="text-xs font-medium text-white truncate mt-0.5">{profile.address}</p>
              </div>
              <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
            </a>
          )}
        </div>

        {actions.showQr && (
          <div className="mt-3">
            <EmbeddedQrBlock
              profile={profile}
              templateId="futuristic-interface"
              onOpenQr={actions.onOpenQr}
              containerClassName="p-3 rounded-xl bg-[#111827] border border-slate-800 hover:border-sky-400"
              titleClassName="text-xs font-semibold text-white"
              subtitleClassName="text-[10px] font-mono-tabular text-slate-400 mt-0.5"
              actionClassName="text-[10px] font-mono-tabular text-sky-400 mt-1.5 inline-block"
              qrWrapperClassName="p-1 rounded-lg bg-white shrink-0"
              qrDark="#090D16"
            />
          </div>
        )}
      </div>

      {/* Bottom Spatial Dock */}
      <div className="relative z-10 mt-5 space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {socials.map((s) => (
            <a
              key={s.key}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="w-9 h-9 rounded-lg bg-[#111827] border border-slate-800 hover:border-sky-400 text-slate-300 hover:text-sky-300 flex items-center justify-center transition"
            >
              <SocialBrandIcon platform={s.platform} icon={s.icon} className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={actions.onSaveContact}
            className="min-h-[42px] rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Save Contact</span>
          </button>
          <button
            type="button"
            onClick={actions.onShareProfile}
            className="min-h-[42px] rounded-xl bg-[#111827] border border-slate-700 hover:border-sky-400 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};
