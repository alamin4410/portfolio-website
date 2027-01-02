"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { navbarConfig } from "@/data/heroConfig";
import { scrollToSection } from "@/lib/scrollToSection";

export function Navbar({ onOpenCommand: _onOpenCommand }: { onOpenCommand?: () => void }) {
  void _onOpenCommand;
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = navbarConfig.links.map((item) => ({
    id: item.id,
    label: item.labelEn,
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
    scrollToSection(id);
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
          onClick={() => scrollToSection("top")}
          className="flex items-center gap-2.5 text-base font-bold tracking-tight text-[var(--fg)] hover:opacity-85 transition-opacity cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1b3b2b] text-xs font-bold text-white shadow-xs">
            {navbarConfig.brandInitials}
          </span>
          <span
            className="text-lg font-bold"
            style={{ fontFamily: "var(--font-editorial-serif)" }}
          >
            {navbarConfig.brandName}
          </span>
        </button>

        {/* Tablet & Desktop Inline Links with terracotta active underline */}
        <ul className="hidden md:flex items-center gap-2 lg:gap-4">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-2.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#b85635] font-semibold"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-2.5 right-2.5 bottom-0 h-[2px] rounded-full bg-[#b85635]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5 relative">
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[#b85635] hover:border-[#b85635] transition-colors cursor-pointer"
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
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#b85635] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-transform hover:scale-[1.03] hover:bg-[#a3492b]"
          >
            <span>{navbarConfig.hireButton.labelEn}</span>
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
            <a
              href={navbarConfig.hireButton.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(navbarConfig.hireButton.href.replace("#", ""));
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#b85635] px-4 py-2.5 text-xs font-semibold text-white shadow-xs"
            >
              <span>{navbarConfig.hireButton.labelEn}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
