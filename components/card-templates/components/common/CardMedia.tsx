import React, { useState } from 'react';
import ProfileImage from '@/src/components/ProfileImage';
import { ProfileData, SocialLinks } from '../../types/card';

interface ProfileAvatarProps {
  profile: ProfileData;
  className?: string;
  imgClassName?: string;
  fallbackBg?: string;
  fallbackText?: string;
  forceType?: 'avatar' | 'logo';
}

export const ProfileMedia: React.FC<ProfileAvatarProps> = ({
  profile,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackBg = 'bg-slate-800',
  fallbackText = 'text-white',
  forceType,
}) => {
  const [errored, setErrored] = useState(false);
  const mode = forceType || profile.displayMedia;
  const src = mode === 'logo' ? profile.logoUrl || profile.avatarUrl : profile.avatarUrl || profile.logoUrl;

  const initials = (profile.fullName || 'U')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  if (!src || errored) {
    return (
      <div className={`flex items-center justify-center font-semibold select-none ${fallbackBg} ${fallbackText} ${className}`}>
        <span>{initials || 'CC'}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={mode === 'logo' ? `${profile.companyName} logo` : profile.fullName}
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className={imgClassName}
      />
    </div>
  );
};

export const CompanyBrand: React.FC<{ profile: ProfileData }> = ({ profile }) => {
  if (!profile.logoUrl && !profile.companyName) return null;
  return (
    <span className="inline-flex max-w-full min-w-0 items-center gap-2 align-middle">
      {profile.logoUrl && <ProfileImage src={profile.logoUrl} alt={profile.companyName ? `${profile.companyName} logo` : 'Company logo'} className="h-7 w-7 shrink-0 rounded-md bg-white object-contain p-0.5" />}
      {profile.companyName && <span className="min-w-0 break-words">{profile.companyName}</span>}
    </span>
  );
};

export type SocialPlatform = keyof SocialLinks;

export interface SocialItem {
  key: string;
  label: string;
  url: string;
  icon?: string;
  platform: string;
}

export function getActiveSocials(profile: ProfileData): SocialItem[] {
  const entries = profile.socialItems ?? Object.entries(profile.socials).map(([key, url]) => ({ key, label: key, url }));
  return entries.flatMap((item) => {
    const value = item.url?.trim();
    if (!value) return [];
    const url = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    const name = item.label.toLowerCase().trim();
    const platform = /twitter|^x(?:\s|$|\()/i.test(name) ? 'x' : name;
    return [{ ...item, url, platform }];
  });
}

export const SocialBrandIcon: React.FC<{ platform: string; icon?: string; className?: string }> = ({
  platform, icon,
  className = 'w-4 h-4',
}) => {
  switch (platform) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    default:
      if (icon && /^https?:\/\//i.test(icon)) return <img src={icon} alt="" className={`${className} object-contain`} />;
      if (icon && /^(fa[bsrl]?\s|fa-)/.test(icon)) return <i className={`${icon} ${className}`} aria-hidden="true" />;
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>;
  }
};

export const VerifiedSeal: React.FC<{ className?: string }> = ({ className = 'w-4 h-4 text-blue-500' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-label="Verified profile">
    <path d="M12 2l2.39 2.15 3.16-.52 1.07 3.02 2.9 1.38-.52 3.16L23 13.58l-2 2.47.18 3.2-3.04 1.02-1.45 2.86-3.17-.47L11 24l-2.39-2.15-3.16.52-1.07-3.02-2.9-1.38.52-3.16L1 10.42l2-2.47-.18-3.2 3.04-1.02 1.45-2.86 3.17.47L12 2zm-1.2 14.2l5.4-5.4-1.4-1.4-4 4-2-2-1.4 1.4 3.4 3.4z" />
  </svg>
);
