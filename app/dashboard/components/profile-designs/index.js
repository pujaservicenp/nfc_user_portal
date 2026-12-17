// import { LUCY_DIAMOND_DESIGN } from "./lucyDiamondDesign";
// import { KEVIN_MONO_DESIGN } from "./kevinMonoDesign";
// import { BERTHA_CLASSIC_DESIGN } from "./berthaClassicDesign";
// import { SOPHIA_WAVE_DESIGN } from "./sophiaWaveDesign";
// import { PROFESSIONAL_WAVE_DESIGN } from "./professionalWaveDesign";
import { MINIMAL_BLACK_DESIGN } from "./minimalBlackDesign";
import {GLASSMORPHISM_DESIGN} from "./glassMorphismDesign";
import { NEON_LIME_DESIGN } from "./neonLimeDesign";
import { REFERENCE_COLLECTION } from "./referenceCollection";


const BASE_PROFILE_DESIGNS = [
  // SOPHIA_WAVE_DESIGN,
  // LUCY_DIAMOND_DESIGN,
  // KEVIN_MONO_DESIGN,
  // BERTHA_CLASSIC_DESIGN,
  // PROFESSIONAL_WAVE_DESIGN,
  // MINIMAL_BLACK_DESIGN,
  GLASSMORPHISM_DESIGN,
  NEON_LIME_DESIGN,
  ...REFERENCE_COLLECTION,
  { id: "executive-dark", name: "Executive Dark", description: "Card template", layout: "executive-dark" },
  { id: "luxury-black-gold", name: "Luxury Black & Gold", description: "Card template", layout: "luxury-black-gold" },
  { id: "digital-identity", name: "Digital Identity", description: "Card template", layout: "digital-identity" },
  { id: "futuristic-interface", name: "Futuristic Interface", description: "Card template", layout: "futuristic-interface" },
  { id: "abstract-geometry", name: "Abstract Geometry", description: "Card template", layout: "abstract-geometry" },
  { id: "portfolio-showcase", name: "Portfolio Showcase", description: "Card template", layout: "portfolio-showcase" },
  { id: "vibrant-gradient", name: "Vibrant Gradient", description: "Card template", layout: "vibrant-gradient" },
  { id: "scandinavian-minimal", name: "Scandinavian Minimal", description: "Card template", layout: "scandinavian-minimal" },
  { id: "soft-pastel", name: "Soft Pastel", description: "Card template", layout: "soft-pastel" },
  { id: "modern-monochrome", name: "Modern Monochrome", description: "Card template", layout: "modern-monochrome" },
  { id: "elegant-beige", name: "Elegant Beige", description: "Card template", layout: "elegant-beige" },


];

export const PROFILE_DESIGNS = BASE_PROFILE_DESIGNS.map((design) => ({
  ...design,
  theme_id: design.theme_id ?? null,
}));

export const PROFILE_DESIGN_BY_THEME_ID = PROFILE_DESIGNS.reduce((acc, design) => {
  if (design.theme_id != null) acc[design.theme_id] = design;
  return acc;
}, {});
