// Central export for all themes
// export { SophiaWaveTheme } from './SophiaWave';
// export { LucyDiamondTheme } from './LucyDiamond';
export { KevinMonoTheme } from './KevinMono/KevinMono';
export { BerthaClassicTheme } from './BerthaClassic/BerthaClassic';
export { ProfessionalWaveTheme } from './ProfessionalWave/ProfessionalWave';
export { NeoGlassTheme } from './NeoGlass/NeoGlass';
export { MinimalBlackTheme } from './MinimalBlack/MinimalBlack';

// Theme registry for easy access
export const THEMES_REGISTRY = {
  // "sophia-wave": require('./SophiaWave').SophiaWaveTheme,
  // "lucy-diamond": require('./LucyDiamond').LucyDiamondTheme,
  "kevin-mono": require('./KevinMono/KevinMono').KevinMonoTheme,
  "bertha-classic": require('./BerthaClassic/BerthaClassic').BerthaClassicTheme,
  "professional-wave": require('./ProfessionalWave/ProfessionalWave').ProfessionalWaveTheme,
  "neo-glass": require('./NeoGlass/NeoGlass').NeoGlassTheme,
  "minimal-black": require('./MinimalBlack/MinimalBlack').MinimalBlackTheme,
};

// Get theme by ID
export const getThemeById = (themeId) => THEMES_REGISTRY[themeId] || null;

// Get all themes
export const getAllThemes = () => Object.values(THEMES_REGISTRY);
