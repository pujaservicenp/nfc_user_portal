"use client";
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

// Default theme used when no theme is saved or selected
const DEFAULT_THEME = {
  id: null,
  title: "Navy Blue",
  sub_title: "Deep navy accent on clean white.",
  color_code: "#3B4FE8",
};

const applyThemeToDom = (theme) => {
  if (!theme?.color_code) return;
  document.documentElement.style.setProperty("--theme-primary", theme.color_code);
};

export function ThemeProvider({ children }) {
  const [activeTheme, setActiveThemeState] = useState(DEFAULT_THEME);

  // On mount: restore from localStorage, or apply default
  useEffect(() => {
    try {
      const saved = localStorage.getItem("activeTheme");
      if (saved) {
        const parsed = JSON.parse(saved);
        applyThemeToDom(parsed);
        setActiveThemeState(parsed);
      } else {
        // No saved theme — apply the default navy color
        applyThemeToDom(DEFAULT_THEME);
      }
    } catch {
      applyThemeToDom(DEFAULT_THEME);
    }
  }, []);

  const setActiveTheme = (theme) => {
    if (!theme) return;
    applyThemeToDom(theme);
    setActiveThemeState(theme);
    try {
      localStorage.setItem("activeTheme", JSON.stringify(theme));
    } catch {
      // ignore
    }
  };

  return (
    <ThemeContext.Provider value={{ activeTheme, setActiveTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
};