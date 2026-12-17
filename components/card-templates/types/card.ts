export type TemplateCategory =
  | 'Premium & Corporate'
  | 'Modern & Futuristic'
  | 'Creative & Artistic'
  | 'Minimal & Lifestyle';

export type TemplateTier = 'Free' | 'Premium';

export interface SocialLinks {
  linkedin: string;
  facebook: string;
  instagram: string;
  x: string;
  youtube: string;
}

export interface ProfileData {
  fullName: string;
  designation: string;
  companyName: string;
  bio: string;
  avatarUrl: string;
  logoUrl: string;
  displayMedia: 'avatar' | 'logo';
  coverUrl: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  whatsapp: string;
  verified: boolean;
  socials: SocialLinks;
  socialItems?: Array<{ key: string; label: string; url: string; icon?: string }>;
}

export interface CardActionHandlers {
  onSaveContact: () => void;
  onShareProfile: () => void;
  onOpenQr: () => void;
  onCopyValue: (label: string, value: string) => void;
  copiedKey: string | null;
  compact?: boolean;
  showQr?: boolean;
}

export interface CardTemplateProps {
  profile: ProfileData;
  actions: CardActionHandlers;
}

export interface TemplateMetadata {
  id: string;
  name: string;
  category: TemplateCategory;
  tier: TemplateTier;
  tagline: string;
  accentColor: string;
  surfaceMode: 'light' | 'dark' | 'gradient';
  layoutStyle: string;
}
