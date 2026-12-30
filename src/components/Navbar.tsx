"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Command, Languages, Moon, Sun, Palette } from "lucide-react";
import { ACCENT_OPTIONS, useTheme } from "./ThemeProvider";
import { portfolioData } from "@/data/portfolio";
import { uiCopy } from "@/data/translations";

export function Navbar({ onOpenCommand }: { onOpenCommand: () => void }) {
  const { theme, toggleTheme, accent, setAccent, lang, toggleLang } = useTheme();
  const [activeSection, setActiveSection] = useState("about");
  const [showPalette, setShowPalette] = useState(false);

  const t = uiCopy[lang].nav;
  const navItems = [
    { id: "about", label: t.about },
    { id: "projects", label: t.projects },
    { id: "experience", label: t.experience },
    { id: "contact", label: t.contact },
  ];

  useEffect(() => {
    const sections = ["about", "projects", "experience", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-4 z-40 mx-auto max-w-5xl px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between gap-3 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/85 px-4 py-2 backdrop-blur-md shadow-sm"
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--fg)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-soft)] font-mono text-xs font-bold text-[var(--accent)]">
            {portfolioData.profile.name.slice(0, 2).toUpperCase()}
          </span>
          <span className="hidden sm:inline">{portfolioData.profile.name}</span>
        </button>

        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? "text-[var(--fg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] -z-10"
                    />
                  )}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5 relative">
          {/* Language Switcher (EN / বাংলা) */}
          <button
            onClick={toggleLang}
            aria-label={lang === "en" ? "Switch to Bengali" : "Switch to English"}
            title={lang === "en" ? "বাংলায় দেখুন" : "View in English"}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{t.langLabel}</span>
          </button>

          <button
            onClick={onOpenCommand}
            aria-label="Open Command Palette (Ctrl+K or Cmd+K)"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-mono text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <Command className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">K</span>
          </button>

          <div className="relative">
            <button
              onClick={() => setShowPalette((v) => !v)}
              aria-label="Customize accent color"
              title="Customize accent color"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {showPalette && (
              <div
                className="absolute right-0 mt-2 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-2 shadow-lg"
                role="menu"
                aria-label="Accent color choices"
              >
                {ACCENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setAccent(opt.id);
                      setShowPalette(false);
                    }}
                    aria-label={`Select ${opt.label} accent`}
                    title={opt.label}
                    className={`h-5 w-5 rounded-full transition-transform cursor-pointer ${
                      accent === opt.id
                        ? "scale-115 ring-2 ring-[var(--fg)] ring-offset-2 ring-offset-[var(--bg-elevated)]"
                        : "hover:scale-110"
                    }`}
                    style={{ backgroundColor: opt.swatch }}
                  />
                ))}
              </div>
            )}
          </div>

          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
