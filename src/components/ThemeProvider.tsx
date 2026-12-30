"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "@/data/translations";

export type ThemeMode = "dark" | "light";
export type AccentColor = "teal" | "indigo" | "amber" | "rose";

interface ThemeContextValue {
  theme: ThemeMode;
  accent: AccentColor;
  lang: Lang;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  setAccent: (accent: AccentColor) => void;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ACCENT_OPTIONS: { id: AccentColor; label: string; swatch: string }[] = [
  { id: "teal", label: "Teal", swatch: "#2dd4bf" },
  { id: "indigo", label: "Indigo", swatch: "#818cf8" },
  { id: "amber", label: "Amber", swatch: "#fbbf24" },
  { id: "rose", label: "Rose", swatch: "#fb7185" },
];

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [accent, setAccentState] = useState<AccentColor>("teal");
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme") as ThemeMode | null;
    const savedAccent = localStorage.getItem("portfolio-accent") as AccentColor | null;
    const savedLang = localStorage.getItem("portfolio-lang") as Lang | null;

    const raf = requestAnimationFrame(() => {
      if (savedTheme === "light" || savedTheme === "dark") {
        setThemeState(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
      } else {
        document.documentElement.classList.remove("dark");
      }

      if (savedAccent && ["teal", "indigo", "amber", "rose"].includes(savedAccent)) {
        setAccentState(savedAccent);
        document.documentElement.setAttribute("data-accent", savedAccent);
      }

      if (savedLang === "en" || savedLang === "bn") {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }
    });

    return () => cancelAnimationFrame(raf);
  }, []);

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    localStorage.setItem("portfolio-theme", mode);
    document.documentElement.classList.toggle("dark", mode === "dark");
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const setAccent = (nextAccent: AccentColor) => {
    setAccentState(nextAccent);
    localStorage.setItem("portfolio-accent", nextAccent);
    document.documentElement.setAttribute("data-accent", nextAccent);
  };

  const setLang = (nextLang: Lang) => {
    setLangState(nextLang);
    localStorage.setItem("portfolio-lang", nextLang);
    document.documentElement.lang = nextLang;
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "bn" : "en");
  };

  return (
    <ThemeContext.Provider
      value={{ theme, accent, lang, toggleTheme, setTheme, setAccent, setLang, toggleLang }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
