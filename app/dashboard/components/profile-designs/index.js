// import { LUCY_DIAMOND_DESIGN } from "./lucyDiamondDesign";
// import { KEVIN_MONO_DESIGN } from "./kevinMonoDesign";
// import { BERTHA_CLASSIC_DESIGN } from "./berthaClassicDesign";
// import { SOPHIA_WAVE_DESIGN } from "./sophiaWaveDesign";
// import { PROFESSIONAL_WAVE_DESIGN } from "./professionalWaveDesign";
import { MINIMAL_BLACK_DESIGN } from "./minimalBlackDesign";
import { CLASSIC_GRADIENT_DESIGN } from "./classicGradient";
import { MODERN_DARK_DESIGN } from "./ModernDarkDesign";
import { CREATIVE_CURVE_DESIGN } from "./creativeCurveDesign";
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
  CLASSIC_GRADIENT_DESIGN,
  MODERN_DARK_DESIGN,
  CREATIVE_CURVE_DESIGN,
  GLASSMORPHISM_DESIGN,
  NEON_LIME_DESIGN,
  ...REFERENCE_COLLECTION,


];

export const PROFILE_DESIGNS = BASE_PROFILE_DESIGNS.map((design) => ({
  ...design,
  theme_id: design.theme_id ?? null,
}));

export const PROFILE_DESIGN_BY_THEME_ID = PROFILE_DESIGNS.reduce((acc, design) => {
  if (design.theme_id != null) acc[design.theme_id] = design;
  return acc;
}, {});
