"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type AtelierTheme = "atelier-ivory" | "obsidian-bronze";

interface ThemeContextValue {
  theme: AtelierTheme;
  setTheme: (theme: AtelierTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "atelier-ivory",
  setTheme: () => {},
  toggleTheme: () => {},
});

const STORAGE_KEY = "sgold-atelier-theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<AtelierTheme>("atelier-ivory");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as AtelierTheme | null;
      if (saved === "obsidian-bronze" || saved === "atelier-ivory") {
        setThemeState(saved);
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const setTheme = (next: AtelierTheme) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access issues
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "atelier-ivory" ? "obsidian-bronze" : "atelier-ivory");
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAtelierTheme() {
  return useContext(ThemeContext);
}
