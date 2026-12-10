"use client";
import { useEffect } from "react";
import { useTheme } from "@/app/context/ThemeContext";
import { useGetUserSettings } from "@/src/api/profile";
import { PROFILE_DESIGN_BY_THEME_ID } from "./profile-designs";

// Drop this component anywhere inside the dashboard layout.
// It reads the user's saved theme from the API and seeds
// ThemeContext (and therefore the CSS variable) on first mount.
export default function ThemeInitializer() {
  const { setActiveTheme, activeTheme } = useTheme();
  const { settings } = useGetUserSettings();

  const resolveThemeFromSettings = () => {
    if (settings?.aesthetic_configuration) return settings.aesthetic_configuration;

    const themeId = Number(settings?.themes_id ?? settings?.theme_id);
    const design = themeId ? PROFILE_DESIGN_BY_THEME_ID[themeId] : null;

    if (!design) return null;

    const colorCodeByThemeId = {
      1: "#0f172a",
      2: "#64748b",
      3: "#2563eb",
      4: "#000000",
      5: "#2f6bff",
    };

    return {
      id: design.id,
      title: design.name,
      sub_title: design.description,
      color_code: colorCodeByThemeId[themeId] || "#3B4FE8",
    };
  };

  useEffect(() => {
    // Only seed if context doesn't already have a theme
    // (e.g. restored from localStorage by ThemeProvider)
    const resolvedTheme = resolveThemeFromSettings();
    if (!activeTheme && resolvedTheme) {
      setActiveTheme(resolvedTheme);
    }
  }, [settings, activeTheme, setActiveTheme]);

  return null;
}