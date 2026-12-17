import { ProfileData } from '../types/card';

function sanitizeVCardValue(val: string): string {
  return val.replace(/\r?\n/g, ' ').replace(/;/g, '\\;').trim();
}

export function generateVCard(profile: ProfileData): string {
  const parts = profile.fullName.trim().split(/\s+/);
  const firstName = parts[0] || '';
  const lastName = parts.slice(1).join(' ') || '';

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${sanitizeVCardValue(profile.fullName)}`,
    `N:${sanitizeVCardValue(lastName)};${sanitizeVCardValue(firstName)};;;`,
    profile.companyName ? `ORG:${sanitizeVCardValue(profile.companyName)}` : '',
    profile.designation ? `TITLE:${sanitizeVCardValue(profile.designation)}` : '',
    profile.phone ? `TEL;TYPE=CELL,VOICE:${sanitizeVCardValue(profile.phone)}` : '',
    profile.whatsapp ? `TEL;TYPE=WORK,MSG:${sanitizeVCardValue(profile.whatsapp)}` : '',
    profile.email ? `EMAIL;TYPE=INTERNET,WORK:${sanitizeVCardValue(profile.email)}` : '',
    profile.website ? `URL:${sanitizeVCardValue(formatWebsiteUrl(profile.website))}` : '',
    profile.address ? `ADR;TYPE=WORK:;;${sanitizeVCardValue(profile.address)};;;;` : '',
    profile.bio ? `NOTE:${sanitizeVCardValue(profile.bio)}` : '',
    profile.socials.linkedin ? `X-SOCIALPROFILE;TYPE=linkedin:${sanitizeVCardValue(profile.socials.linkedin)}` : '',
    profile.socials.x ? `X-SOCIALPROFILE;TYPE=twitter:${sanitizeVCardValue(profile.socials.x)}` : '',
    profile.socials.instagram ? `X-SOCIALPROFILE;TYPE=instagram:${sanitizeVCardValue(profile.socials.instagram)}` : '',
    'END:VCARD',
  ].filter(Boolean);

  return lines.join('\r\n');
}

export function downloadVCard(profile: ProfileData): void {
  const vcard = generateVCard(profile);
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = (profile.fullName || 'contact')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  link.href = url;
  link.download = `${slug || 'visiting-card'}.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function formatWebsiteUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function displayWebsiteHost(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
}

export function formatWhatsAppUrl(phone: string): string {
  const digits = phone.replace(/[^\d]/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}

export function formatMapUrl(address: string): string {
  return `https://maps.google.com/?q=${encodeURIComponent(address)}`;
}

function toBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Utf8(b64: string): string {
  const normalized = b64.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function buildShareUrl(
  profile: ProfileData,
  templateId: string,
  showQr?: boolean
): string {
  return `${window.location.origin}${window.location.pathname}`;
}

export function parseShareUrl(): {
  viewMode: 'card' | 'studio';
  templateId?: string;
  showQr?: boolean;
  profile?: Partial<ProfileData>;
} {
  const params = new URLSearchParams(window.location.search);
  const viewMode = params.get('view') === 'card' ? 'card' : 'studio';
  const templateId = params.get('tpl') || undefined;
  const qrParam = params.get('qr');
  const showQr = qrParam === '1' ? true : qrParam === '0' ? false : undefined;
  const rawCard = params.get('card');
  let profile: Partial<ProfileData> | undefined;

  if (rawCard) {
    try {
      profile = JSON.parse(fromBase64Utf8(rawCard)) as Partial<ProfileData>;
    } catch {
      profile = undefined;
    }
  }

  return { viewMode, templateId, showQr, profile };
}

export async function shareProfile(
  profile: ProfileData,
  templateId: string
): Promise<{ method: 'native' | 'clipboard'; url: string }> {
  const url = buildShareUrl(profile, templateId);
  const shareText = `${profile.fullName} — ${profile.designation}${profile.companyName ? ` at ${profile.companyName}` : ''}`;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: `${profile.fullName} | Digital Visiting Card`,
        text: shareText,
        url,
      });
      return { method: 'native', url };
    } catch {
      // Fall through to clipboard copy if share sheet dismissed or blocked in iframe
    }
  }

  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(url);
  }
  return { method: 'clipboard', url };
}
