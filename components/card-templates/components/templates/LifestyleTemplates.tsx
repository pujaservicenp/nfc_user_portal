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

/* 16. SCANDINAVIAN MINIMAL — Soft birch linen, Nordic sage accents, right-aligned soft portrait split */
export const ScandinavianMinimalTemplate: React.FC<CardTemplateProps> = ({ profile, actions }) => {
  const socials = getActiveSocials(profile);
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const webUrl = formatWebsiteUrl(profile.website);

  return (
    <div className="min-h-full bg-[#F4F3EF] text-[#262925] p-6 flex flex-col justify-between">
      <div>
        {/* Calm Header Row */}
        <div className="flex items-center justify-between text-xs text-[#646D63]">
          <span className="font-medium"><CompanyBrand profile={profile} /></span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={actions.onOpenQr} className="hover:text-[#262925]" aria-label="QR Code">
              <QrCode className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Split: Name Left, Soft Portrait Right */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1E221D] leading-tight">
                {profile.fullName}
              </h2>
              {profile.verified && <VerifiedSeal className="w-4 h-4 text-[#4A6B5D] shrink-0" />}
            </div>
            <p className="text-xs text-[#4A6B5D] font-medium mt-1">{profile.designation}</p>
          </div>
          <ProfileMedia
            profile={profile}
            className="w-20 h-20 rounded-2xl border border-[#DCE0D8] shrink-0"
            fallbackBg="bg-[#4A6B5D]"
          />
        </div>

        <p className="mt-5 text-xs leading-relaxed text-[#575D55]">{profile.bio}</p>

        {/* Serene Hairline List */}
        <div className="mt-6 divide-y divide-[#E2E0D8] border-y border-[#E2E0D8] text-xs">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="py-3 flex items-center gap-3 hover:text-[#4A6B5D] transition">
              <Mail className="w-3.5 h-3.5 text-[#4A6B5D] shrink-0" />
              <span className="truncate">{profile.email}</span>
            </a>
          )}
          {profile.phone && (
            <a href={`tel:${profile.phone}`} className="py-3 flex items-center gap-3 hover:text-[#4A6B5D] transition">
              <Phone className="w-3.5 h-3.5 text-[#4A6B5D] shrink-0" />
              <span className="truncate font-mono-tabular">{profile.phone}</span>
            </a>
          )}
          {waUrl && (
            <a href={waUrl} target="_blank" rel="noreferrer" className="py-3 flex items-center gap-3 hover:text-[#4A6B5D] transition">
              <MessageCircle className="w-3.5 h-3.5 text-[#4A6B5D] shrink-0" />
              <span className="truncate">WhatsApp · {profile.whatsapp}</span>
            </a>
          )}
          {webUrl && (
            <a href={webUrl} target="_blank" rel="noreferrer" className="py-3 flex items-center gap-3 hover:text-[#4A6B5D] transition">
              <Globe className="w-3.5 h-3.5 text-[#4A6B5D] shrink-0" />
              <span className="truncate">{displayWebsiteHost(profile.website)}</span>
            </a>
          )}
          {profile.address && (
            <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="py-3 flex items-center gap-3 hover:text-[#4A6B5D] transition">
              <MapPin className="w-3.5 h-3.5 text-[#4A6B5D] shrink-0" />
              <span className="truncate">{profile.address}</span>
            </a>
          )}
        </div>

        {actions.showQr && (
          <div className="mt-4">
            <EmbeddedQrBlock
              profile={profile}
              templateId="scandinavian-minimal"
              onOpenQr={actions.onOpenQr}
              containerClassName="p-3 rounded-xl bg-[#EAE8E1] border border-[#DCE0D8] hover:border-[#4A6B5D]"
              titleClassName="text-xs font-semibold text-[#1E221D]"
              subtitleClassName="text-[10px] text-[#575D55] mt-0.5"
              actionClassName="text-[10px] font-semibold text-[#4A6B5D] mt-1.5 inline-block"
              qrWrapperClassName="p-1 rounded-lg bg-[#F4F3EF] border border-[#DCE0D8] shrink-0"
              qrDark="#262925"
              qrLight="#F4F3EF"
            />
          </div>
        )}
      </div>

      {/* Calm Footer */}
      <div className="pt-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.key}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="text-[#646D63] hover:text-[#1E221D] transition"
              >
                <SocialBrandIcon platform={s.platform} icon={s.icon} className="w-4 h-4" />
              </a>
            ))}
          </div>
          <button type="button" onClick={actions.onShareProfile} className="text-xs font-medium text-[#4A6B5D] hover:underline flex items-center gap-1">
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>

        <button
          type="button"
          onClick={actions.onSaveContact}
          className="w-full min-h-[44px] rounded-xl bg-[#4A6B5D] hover:bg-[#3B574B] text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Save Contact</span>
        </button>
      </div>
    </div>
  );
};

/* 17. SOFT PASTEL — Gentle lavender-rose & sky watercolor wash, cloud-white soft surfaces */
export const SoftPastelTemplate: React.FC<CardTemplateProps> = ({ profile, actions }) => {
  const socials = getActiveSocials(profile);
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const webUrl = formatWebsiteUrl(profile.website);

  return (
    <div
      className="min-h-full p-5 text-[#332E3C] flex flex-col justify-between"
      style={{
        background: 'linear-gradient(160deg, #F6EFFA 0%, #EEF4FC 55%, #FDF2F5 100%)',
      }}
    >
      <div>
        <div className="flex items-center justify-between text-xs text-[#6B5F7D]">
          <span className="font-medium"><CompanyBrand profile={profile} /></span>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={actions.onOpenQr} className="p-2 rounded-full bg-white/80 shadow-sm hover:bg-white" aria-label="QR Code">
              <QrCode className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Cloud White Profile Card */}
        <div className="mt-4 bg-white/85 backdrop-blur-md rounded-3xl p-5 shadow-sm border border-white text-center">
          <ProfileMedia
            profile={profile}
            className="w-20 h-20 rounded-full mx-auto ring-4 ring-[#EAE2F8]"
            fallbackBg="bg-[#8B74B8]"
          />
          <div className="mt-3 flex items-center justify-center gap-1.5">
            <h2 className="font-geometric text-xl font-bold text-[#2D2638]">{profile.fullName}</h2>
            {profile.verified && <VerifiedSeal className="w-4 h-4 text-[#7C5CBF]" />}
          </div>
          <p className="text-xs text-[#7C5CBF] font-medium mt-0.5">{profile.designation}</p>
          <p className="mt-3 text-xs text-[#625970] leading-relaxed">{profile.bio}</p>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={actions.onSaveContact}
              className="min-h-[40px] rounded-2xl bg-[#7C5CBF] hover:bg-[#6B4CAD] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Save Contact</span>
            </button>
            <button
              type="button"
              onClick={actions.onShareProfile}
              className="min-h-[40px] rounded-2xl bg-[#F3ECF9] hover:bg-[#E7DBF3] text-[#5B4191] text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* Soft Pastel Contact Tiles */}
        <div className="mt-3.5 space-y-2 text-xs">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 hover:bg-white transition">
              <span className="w-8 h-8 rounded-xl bg-[#EFE8FB] text-[#7C5CBF] flex items-center justify-center shrink-0">
                <Mail className="w-3.5 h-3.5" />
              </span>
              <span className="truncate font-medium">{profile.email}</span>
            </a>
          )}
          {profile.phone && (
            <a href={`tel:${profile.phone}`} className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 hover:bg-white transition">
              <span className="w-8 h-8 rounded-xl bg-[#E3F0FB] text-[#3E7CB1] flex items-center justify-center shrink-0">
                <Phone className="w-3.5 h-3.5" />
              </span>
              <span className="truncate font-mono-tabular font-medium">{profile.phone}</span>
            </a>
          )}
          {waUrl && (
            <a href={waUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 hover:bg-white transition">
              <span className="w-8 h-8 rounded-xl bg-[#E3F6EE] text-[#2F855A] flex items-center justify-center shrink-0">
                <MessageCircle className="w-3.5 h-3.5" />
              </span>
              <span className="truncate font-medium">WhatsApp · {profile.whatsapp}</span>
            </a>
          )}
          {webUrl && (
            <a href={webUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 hover:bg-white transition">
              <span className="w-8 h-8 rounded-xl bg-[#FCEBF0] text-[#B84D6F] flex items-center justify-center shrink-0">
                <Globe className="w-3.5 h-3.5" />
              </span>
              <span className="truncate font-medium">{displayWebsiteHost(profile.website)}</span>
            </a>
          )}
          {profile.address && (
            <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 hover:bg-white transition">
              <span className="w-8 h-8 rounded-xl bg-[#F4F1EA] text-[#7D6B53] flex items-center justify-center shrink-0">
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
              templateId="soft-pastel"
              onOpenQr={actions.onOpenQr}
              containerClassName="p-3 rounded-2xl bg-white/85 border border-white shadow-sm hover:bg-white"
              titleClassName="text-xs font-semibold text-[#2D2638]"
              subtitleClassName="text-[10px] text-[#625970] mt-0.5"
              actionClassName="text-[10px] font-semibold text-[#7C5CBF] mt-1.5 inline-block"
              qrWrapperClassName="p-1 rounded-xl bg-white border border-[#EAE2F8] shrink-0"
              qrDark="#332E3C"
            />
          </div>
        )}
      </div>

      <div className="pt-4 flex flex-wrap items-center justify-center gap-2.5">
        {socials.map((s) => (
          <a
            key={s.key}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
            className="w-9 h-9 rounded-full bg-white/85 hover:bg-[#7C5CBF] text-[#5B4191] hover:text-white flex items-center justify-center shadow-sm transition"
          >
            <SocialBrandIcon platform={s.platform} icon={s.icon} className="w-3.5 h-3.5" />
          </a>
        ))}
      </div>
    </div>
  );
};

/* 19. MODERN MONOCHROME — Pure high-contrast black & white grid, zero radius, inverted hover cells */
export const ModernMonochromeTemplate: React.FC<CardTemplateProps> = ({ profile, actions }) => {
  const socials = getActiveSocials(profile);
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const webUrl = formatWebsiteUrl(profile.website);

  return (
    <div className="min-h-full bg-white text-black flex flex-col justify-between border border-black">
      <div>
        {/* Top Black Bar */}
        <div className="bg-black text-white px-5 py-3.5 flex items-center justify-between text-xs">
          <span className="font-mono-tabular uppercase tracking-widest"><CompanyBrand profile={profile} /></span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={actions.onOpenQr} className="hover:opacity-70" aria-label="QR Code">
              <QrCode className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* High-Contrast Split Grid */}
        <div className="grid grid-cols-12 border-b border-black">
          <div className="col-span-5 border-r border-black">
            <ProfileMedia
              profile={profile}
              className="w-full h-36 grayscale contrast-125"
              fallbackBg="bg-black"
            />
          </div>
          <div className="col-span-7 p-4 flex flex-col justify-center">
            <div className="flex items-center gap-1.5">
              <h2 className="font-display text-xl font-extrabold tracking-tight leading-tight">
                {profile.fullName}
              </h2>
              {profile.verified && <VerifiedSeal className="w-4 h-4 text-black shrink-0" />}
            </div>
            <p className="mt-1 text-xs text-neutral-600 font-medium">{profile.designation}</p>
          </div>
        </div>

        {/* Bio Row */}
        <div className="p-4 border-b border-black text-xs leading-relaxed text-neutral-700">
          {profile.bio}
        </div>

        {/* Sharp Cell Rows */}
        <div className="divide-y divide-black border-b border-black text-xs">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="px-4 py-3 flex items-center justify-between hover:bg-black hover:text-white transition-colors">
              <span className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate font-medium">{profile.email}</span>
              </span>
              <span className="font-mono-tabular text-[10px]">EMAIL</span>
            </a>
          )}
          {profile.phone && (
            <a href={`tel:${profile.phone}`} className="px-4 py-3 flex items-center justify-between hover:bg-black hover:text-white transition-colors">
              <span className="flex items-center gap-2.5 min-w-0">
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate font-mono-tabular font-medium">{profile.phone}</span>
              </span>
              <span className="font-mono-tabular text-[10px]">CALL</span>
            </a>
          )}
          {waUrl && (
            <a href={waUrl} target="_blank" rel="noreferrer" className="px-4 py-3 flex items-center justify-between hover:bg-black hover:text-white transition-colors">
              <span className="flex items-center gap-2.5 min-w-0">
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate font-medium">{profile.whatsapp}</span>
              </span>
              <span className="font-mono-tabular text-[10px]">MSG</span>
            </a>
          )}
          {webUrl && (
            <a href={webUrl} target="_blank" rel="noreferrer" className="px-4 py-3 flex items-center justify-between hover:bg-black hover:text-white transition-colors">
              <span className="flex items-center gap-2.5 min-w-0">
                <Globe className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate font-medium">{displayWebsiteHost(profile.website)}</span>
              </span>
              <span className="font-mono-tabular text-[10px]">WEB</span>
            </a>
          )}
          {profile.address && (
            <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="px-4 py-3 flex items-center justify-between hover:bg-black hover:text-white transition-colors">
              <span className="flex items-center gap-2.5 min-w-0">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate font-medium">{profile.address}</span>
              </span>
              <span className="font-mono-tabular text-[10px]">MAP</span>
            </a>
          )}
        </div>

        {actions.showQr && (
          <div className="border-b border-black">
            <EmbeddedQrBlock
              profile={profile}
              templateId="modern-monochrome"
              onOpenQr={actions.onOpenQr}
              containerClassName="p-4 bg-white hover:bg-neutral-50"
              titleClassName="font-mono-tabular text-xs font-bold uppercase text-black"
              subtitleClassName="text-[10px] text-neutral-600 mt-0.5"
              actionClassName="font-mono-tabular text-[10px] uppercase underline mt-1.5 inline-block"
              qrWrapperClassName="p-1 bg-white border border-black shrink-0"
              qrDark="#000000"
            />
          </div>
        )}
      </div>

      {/* Sharp Grid Footer */}
      <div>
        <div className="grid grid-cols-3 min-[360px]:grid-cols-5 divide-x divide-black border-b border-black">
          {socials.map((s) => (
            <a
              key={s.key}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="h-10 flex items-center justify-center hover:bg-black hover:text-white transition-colors"
            >
              <SocialBrandIcon platform={s.platform} icon={s.icon} className="w-4 h-4" />
            </a>
          ))}
        </div>
        <div className="grid grid-cols-2 divide-x divide-black">
          <button
            type="button"
            onClick={actions.onSaveContact}
            className="min-h-[46px] bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Save</span>
          </button>
          <button
            type="button"
            onClick={actions.onShareProfile}
            className="min-h-[46px] bg-white text-black hover:bg-neutral-100 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* 20. ELEGANT BEIGE — Parisian atelier warm sand & espresso with champagne-bronze rules */
export const ElegantBeigeTemplate: React.FC<CardTemplateProps> = ({ profile, actions }) => {
  const socials = getActiveSocials(profile);
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const webUrl = formatWebsiteUrl(profile.website);

  return (
    <div className="min-h-full bg-[#EFEAE1] text-[#2D241E] p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#8C7456] pb-4 border-b border-[#D8CEBE]">
          <span><CompanyBrand profile={profile} /></span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={actions.onOpenQr} className="hover:text-[#2D241E]" aria-label="QR Code">
              <QrCode className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Double-Framed Atelier Portrait */}
        <div className="mt-6 flex flex-col items-center text-center">
          <div className="p-1.5 border border-[#B39977] bg-[#F8F5EF]">
            <ProfileMedia
              profile={profile}
              className="w-24 h-24"
              fallbackBg="bg-[#2D241E]"
            />
          </div>
          <div className="mt-4 flex items-center gap-1.5">
            <h2 className="font-serif-luxury text-3xl font-semibold text-[#2D241E] tracking-wide">
              {profile.fullName}
            </h2>
            {profile.verified && <VerifiedSeal className="w-4 h-4 text-[#8C7456]" />}
          </div>
          <p className="text-xs text-[#8C7456] tracking-wider uppercase mt-0.5">{profile.designation}</p>
          <p className="mt-3 text-xs leading-relaxed text-[#5D5045] max-w-[270px]">{profile.bio}</p>
        </div>

        {/* Atelier Contact Rows */}
        <div className="mt-6 bg-[#F8F5EF] border border-[#DED5C5] p-4 space-y-3 text-xs">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-[#8C7456] transition">
              <Mail className="w-3.5 h-3.5 text-[#8C7456] shrink-0" />
              <span className="truncate">{profile.email}</span>
            </a>
          )}
          {profile.phone && (
            <a href={`tel:${profile.phone}`} className="flex items-center gap-3 hover:text-[#8C7456] transition">
              <Phone className="w-3.5 h-3.5 text-[#8C7456] shrink-0" />
              <span className="truncate font-mono-tabular">{profile.phone}</span>
            </a>
          )}
          {waUrl && (
            <a href={waUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#8C7456] transition">
              <MessageCircle className="w-3.5 h-3.5 text-[#8C7456] shrink-0" />
              <span className="truncate">WhatsApp · {profile.whatsapp}</span>
            </a>
          )}
          {webUrl && (
            <a href={webUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#8C7456] transition">
              <Globe className="w-3.5 h-3.5 text-[#8C7456] shrink-0" />
              <span className="truncate">{displayWebsiteHost(profile.website)}</span>
            </a>
          )}
          {profile.address && (
            <a href={formatMapUrl(profile.address)} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#8C7456] transition">
              <MapPin className="w-3.5 h-3.5 text-[#8C7456] shrink-0" />
              <span className="truncate">{profile.address}</span>
            </a>
          )}
        </div>

        {actions.showQr && (
          <div className="mt-4">
            <EmbeddedQrBlock
              profile={profile}
              templateId="elegant-beige"
              onOpenQr={actions.onOpenQr}
              containerClassName="p-3.5 bg-[#F8F5EF] border border-[#DED5C5] hover:border-[#8C7456]"
              titleClassName="font-serif-luxury text-sm font-semibold text-[#2D241E]"
              subtitleClassName="text-[10px] text-[#5D5045] mt-0.5"
              actionClassName="text-[10px] uppercase tracking-wider text-[#8C7456] mt-1.5 inline-block"
              qrWrapperClassName="p-1 bg-white border border-[#D4C8B4] shrink-0"
              qrDark="#2D241E"
            />
          </div>
        )}
      </div>

      {/* Atelier Footer */}
      <div className="pt-5 space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.key}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="w-8 h-8 border border-[#D4C8B4] bg-[#F8F5EF] text-[#5D5045] hover:bg-[#2D241E] hover:text-white flex items-center justify-center transition"
            >
              <SocialBrandIcon platform={s.platform} icon={s.icon} className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={actions.onSaveContact}
            className="min-h-[42px] bg-[#2D241E] hover:bg-[#3F332B] text-[#F8F5EF] text-xs font-medium tracking-wider uppercase flex items-center justify-center gap-1.5 transition"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Save Contact</span>
          </button>
          <button
            type="button"
            onClick={actions.onShareProfile}
            className="min-h-[42px] border border-[#2D241E] text-[#2D241E] hover:bg-[#2D241E]/5 text-xs font-medium tracking-wider uppercase flex items-center justify-center gap-1.5 transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};
