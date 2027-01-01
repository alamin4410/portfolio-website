"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Command, Languages, Menu, Moon, Palette, Sun, X } from "lucide-react";
import { ACCENT_OPTIONS, useTheme } from "./ThemeProvider";
import { navbarConfig } from "@/data/heroConfig";
import { uiCopy } from "@/data/translations";

export function Navbar({ onOpenCommand }: { onOpenCommand: () => void }) {
  const { theme, toggleTheme, accent, setAccent, lang, toggleLang } = useTheme();
  const [activeSection, setActiveSection] = useState("about");
  const [showPalette, setShowPalette] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const t = uiCopy[lang].nav;
  const navItems = navbarConfig.links.map((item) => ({
    id: item.id,
    label: lang === "bn" ? item.labelBn : item.labelEn,
    href: item.href,
  }));

  useEffect(() => {
    const sections = navbarConfig.links
      .map((item) => document.getElementById(item.id))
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
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--bg-elevated)]/90 backdrop-blur-md shadow-xs"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12 py-3.5 sm:py-4"
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--fg)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] text-xs font-extrabold text-white shadow-xs">
            {navbarConfig.brandInitials}
          </span>
          <span className="h-4 w-px bg-[var(--border-strong)]" aria-hidden="true" />
          <span className="text-sm font-bold">{navbarConfig.brandName}</span>
        </button>

        {/* Tablet & Desktop Inline Links with active blue underline */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#2563eb]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-2.5 right-2.5 bottom-0 h-[2px] rounded-full bg-[#2563eb]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5 relative">
          <button
            onClick={toggleLang}
            aria-label={lang === "en" ? "Switch to Bengali" : "Switch to English"}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{t.langLabel}</span>
          </button>

          {/* Cmd+K & Accent Picker: shown directly on Tablet/Desktop, tucked inside menu on Mobile */}
          <button
            onClick={onOpenCommand}
            aria-label="Open Command Palette (Ctrl+K or Cmd+K)"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-mono text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <Command className="w-3.5 h-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          <div className="relative hidden sm:block">
            <button
              onClick={() => setShowPalette((v) => !v)}
              aria-label="Customize accent color"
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <a
            href={navbarConfig.hireButton.href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(navbarConfig.hireButton.href.replace("#", ""));
            }}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-transform hover:scale-[1.03]"
          >
            <span>
              {lang === "bn"
                ? navbarConfig.hireButton.labelBn
                : navbarConfig.hireButton.labelEn}
            </span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Dedicated Mobile / Portrait Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="md:hidden mt-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/95 p-3 backdrop-blur-md shadow-xl space-y-3"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollTo(item.id)}
                      className={`w-full rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                          : "bg-[var(--bg-subtle)]/60 text-[var(--fg)] hover:bg-[var(--bg-subtle)]"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
              <div className="flex items-center gap-2">
                {ACCENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setAccent(opt.id)}
                    aria-label={`Select ${opt.label} accent`}
                    className={`h-5 w-5 rounded-full cursor-pointer ${
                      accent === opt.id
                        ? "ring-2 ring-[var(--fg)] ring-offset-2 ring-offset-[var(--bg-elevated)]"
                        : ""
                    }`}
                    style={{ backgroundColor: opt.swatch }}
                  />
                ))}
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommand();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 text-[11px] font-mono text-[var(--fg-muted)] cursor-pointer"
              >
                <Command className="w-3 h-3" />
                <span>Quick Menu</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
