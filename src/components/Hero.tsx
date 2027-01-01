"use client";

import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check, Copy, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";
import { Magnetic } from "./Magnetic";
import { SocialBar } from "./SocialBar";
import { HeroWebGLCanvas } from "./HeroWebGLCanvas";

export function Hero() {
  const { lang } = useTheme();
  const t = uiCopy[lang].hero;
  const [bioMode, setBioMode] = useState<"short" | "detailed">("short");
  const [copied, setCopied] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    },
    { scope: heroRef }
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard permission ignored
    }
  };

  return (
    <section
      ref={heroRef}
      id="about"
      className="relative overflow-hidden pt-8 pb-10 sm:pt-14 sm:pb-16 lg:pt-22 lg:pb-20"
    >
      <HeroWebGLCanvas />
      <div className="relative z-10 space-y-5 sm:space-y-6 lg:space-y-7">
        <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/90 backdrop-blur-xs px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-medium text-[var(--fg-muted)] shadow-xs">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="truncate">{t.availability}</span>
        </div>

        <div className="hero-stagger space-y-3">
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest text-[var(--accent)]">
            {t.nameRole}
          </p>
          <h1
            className="tracking-tight text-[var(--fg)] max-w-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="block echo-outline text-5xl sm:text-6xl lg:text-[72px] font-extrabold leading-[1.02] tracking-tight">
              {t.headlineEcho}
            </span>
            <span className="block mt-1 text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] tracking-tight">
              {t.headlineSolid}
            </span>
          </h1>
        </div>

        <div className="max-w-2xl space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5 text-xs">
            <button
              onClick={() => setBioMode("short")}
              className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                bioMode === "short"
                  ? "bg-[var(--bg-elevated)] text-[var(--fg)] shadow-xs"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              {t.shortBioBtn}
            </button>
            <button
              onClick={() => setBioMode("detailed")}
              className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                bioMode === "detailed"
                  ? "bg-[var(--bg-elevated)] text-[var(--fg)] shadow-xs"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              {t.fullStoryBtn}
            </button>
          </div>

          {bioMode === "short" ? (
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-[var(--fg-muted)]">
              {t.shortBio}
            </p>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className="space-y-2 text-sm sm:text-base leading-relaxed text-[var(--fg-muted)]"
            >
              {t.detailedBio.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </motion.div>
          )}
        </div>

        {/* Mobile: clean full-width stacked CTAs; Tablet & Desktop: inline */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
          <Magnetic className="w-full sm:w-auto">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 sm:py-2.5 text-sm font-semibold text-[var(--accent-fg)] shadow-sm transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{t.hireMe}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Magnetic>

          <Magnetic className="w-full sm:w-auto">
            <button
              onClick={copyEmail}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer shadow-xs"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  <span>{t.copiedEmail}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span className="truncate">{portfolioData.profile.email}</span>
                </>
              )}
            </button>
          </Magnetic>
        </div>

        {/* Dedicated Responsive Social Bar */}
        <div className="pt-1">
          <SocialBar showLabels />
        </div>

        {/* Metrics: 2x2 on Mobile & Tablet, 4-col on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-4 border-t border-[var(--border)]">
          {t.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-xs"
            >
              <div className="text-lg sm:text-2xl font-bold tracking-tight text-[var(--fg)]">
                {m.value}
              </div>
              <div className="text-[11px] sm:text-xs text-[var(--fg-muted)] mt-0.5">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
