import React from 'react';
import { CardTemplateProps, TemplateCategory, TemplateMetadata } from '../../types/card';
import {
  ExecutiveDarkTemplate,
  LuxuryBlackGoldTemplate,
} from './CorporateTemplates';
import {
  AbstractGeometryTemplate,
  PortfolioShowcaseTemplate,
  VibrantGradientTemplate,
} from './CreativeTemplates';
import {
  DigitalIdentityTemplate,
  FuturisticInterfaceTemplate,
} from './FuturisticTemplates';
import {
  ElegantBeigeTemplate,
  ModernMonochromeTemplate,
  ScandinavianMinimalTemplate,
  SoftPastelTemplate,
} from './LifestyleTemplates';

export interface RegisteredTemplate extends TemplateMetadata {
  Component: React.FC<CardTemplateProps>;
}

export const TEMPLATE_CATEGORIES: Array<'All' | TemplateCategory> = [
  'All',
  'Premium & Corporate',
  'Modern & Futuristic',
  'Creative & Artistic',
  'Minimal & Lifestyle',
];

export const CARD_TEMPLATES: RegisteredTemplate[] = [
  // 1. Premium & Corporate
  {
    id: 'executive-dark',
    name: 'Executive Dark',
    category: 'Premium & Corporate',
    tier: 'Free',
    tagline: 'Midnight architectural header with curved action sheet',
    accentColor: '#1D4ED8',
    surfaceMode: 'dark',
    layoutStyle: 'Split Canopy & Sheet',
    Component: ExecutiveDarkTemplate,
  },
  {
    id: 'luxury-black-gold',
    name: 'Luxury Black & Gold',
    category: 'Premium & Corporate',
    tier: 'Premium',
    tagline: 'Obsidian matte framing with champagne gold filigree',
    accentColor: '#D4AF37',
    surfaceMode: 'dark',
    layoutStyle: 'Centered Crest',
    Component: LuxuryBlackGoldTemplate,
  },

  // 2. Modern & Futuristic
  {
    id: 'digital-identity',
    name: 'Digital Identity',
    category: 'Modern & Futuristic',
    tier: 'Premium',
    tagline: 'Smart NFC credential pass with embedded live QR badge',
    accentColor: '#0F172A',
    surfaceMode: 'light',
    layoutStyle: 'Smart ID Pass',
    Component: DigitalIdentityTemplate,
  },
  {
    id: 'futuristic-interface',
    name: 'Futuristic Interface',
    category: 'Modern & Futuristic',
    tier: 'Premium',
    tagline: 'Spatial OS orbital frame with modular telemetry bento tiles',
    accentColor: '#38BDF8',
    surfaceMode: 'dark',
    layoutStyle: 'Orbital Bento',
    Component: FuturisticInterfaceTemplate,
  },

  // 3. Creative & Artistic
  {
    id: 'abstract-geometry',
    name: 'Abstract Geometry',
    category: 'Creative & Artistic',
    tier: 'Premium',
    tagline: 'Arch-framed portrait set within Bauhaus geometric shapes',
    accentColor: '#FCA311',
    surfaceMode: 'gradient',
    layoutStyle: 'Geometric Arch',
    Component: AbstractGeometryTemplate,
  },
  {
    id: 'portfolio-showcase',
    name: 'Portfolio Showcase',
    category: 'Creative & Artistic',
    tier: 'Premium',
    tagline: 'Full-bleed portrait hero with floating studio quick-bar',
    accentColor: '#F59E0B',
    surfaceMode: 'dark',
    layoutStyle: 'Hero Showcase',
    Component: PortfolioShowcaseTemplate,
  },
  {
    id: 'vibrant-gradient',
    name: 'Vibrant Gradient',
    category: 'Creative & Artistic',
    tier: 'Free',
    tagline: 'Sunset tangerine silk backdrop with dark obsidian tiles',
    accentColor: '#E11D48',
    surfaceMode: 'gradient',
    layoutStyle: 'Gradient Dock',
    Component: VibrantGradientTemplate,
  },

  // 4. Minimal & Lifestyle
  {
    id: 'scandinavian-minimal',
    name: 'Scandinavian Minimal',
    category: 'Minimal & Lifestyle',
    tier: 'Free',
    tagline: 'Birch linen canvas with Nordic sage accents and calm balance',
    accentColor: '#4A6B5D',
    surfaceMode: 'light',
    layoutStyle: 'Split Calm',
    Component: ScandinavianMinimalTemplate,
  },
  {
    id: 'soft-pastel',
    name: 'Soft Pastel',
    category: 'Minimal & Lifestyle',
    tier: 'Free',
    tagline: 'Gentle lavender and sky wash with cloud-white surfaces',
    accentColor: '#7C5CBF',
    surfaceMode: 'light',
    layoutStyle: 'Cloud Floating',
    Component: SoftPastelTemplate,
  },
  {
    id: 'modern-monochrome',
    name: 'Modern Monochrome',
    category: 'Minimal & Lifestyle',
    tier: 'Free',
    tagline: 'Pure zero-radius grayscale grid with inverted hover states',
    accentColor: '#000000',
    surfaceMode: 'light',
    layoutStyle: 'Brutalist Grid',
    Component: ModernMonochromeTemplate,
  },
  {
    id: 'elegant-beige',
    name: 'Elegant Beige',
    category: 'Minimal & Lifestyle',
    tier: 'Premium',
    tagline: 'Parisian atelier warm sand with double-framed portrait',
    accentColor: '#8C7456',
    surfaceMode: 'light',
    layoutStyle: 'Atelier Frame',
    Component: ElegantBeigeTemplate,
  },
];

export function getTemplateById(id: string): RegisteredTemplate {
  return CARD_TEMPLATES.find((t) => t.id === id) || CARD_TEMPLATES[0];
}
