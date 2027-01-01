"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Bot, Globe, Mail, Settings } from "lucide-react";
import { heroConfig, type HeroFeatureIcon } from "@/data/heroConfig";
import { useTheme } from "./ThemeProvider";
import { Magnetic } from "./Magnetic";
import { HeroWebGLCanvas } from "./HeroWebGLCanvas";

function FeatureIcon({ icon }: { icon: HeroFeatureIcon }) {
  switch (icon) {
    case "cog":
      return <Settings className="w-6 h-6 text-[#2563eb]" aria-hidden="true" />;
    case "bot":
      return <Bot className="w-6 h-6 text-[#2563eb]" aria-hidden="true" />;
    case "globe":
      return <Globe className="w-6 h-6 text-[#2563eb]" aria-hidden="true" />;
  }
}

function scrollToTarget(href: string) {
  if (!href.startsWith("#")) {
    window.location.href = href;
    return;
  }
  const el = document.getElementById(href.slice(1));
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function Hero() {
  const { lang, theme } = useTheme();
  const heroRef = useRef<HTMLElement>(null);
  const isDark = theme === "dark";
  const isBn = lang === "bn";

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

  return (
    <section
      ref={heroRef}
      id="about"
      className={`relative -mt-[68px] sm:-mt-[76px] pt-[84px] sm:pt-[96px] lg:pt-[104px] pb-0 overflow-hidden border-b border-[var(--border)] ${
        isDark
          ? "bg-gradient-to-br from-[#0f172a] via-[#111c36] to-[#132042]"
          : "bg-gradient-to-br from-[#f8fbff] via-[#f0f6ff] to-[#e2edff]"
      }`}
    >
      {/* Optional 3D WebGL Node Constellation Backdrop */}
      {heroConfig.visuals.showWebGL && <HeroWebGLCanvas />}

      {/* Soft Wave & Dot-Grid Accents matching the source banner */}
      {heroConfig.visuals.showWaves && (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-0 w-full h-24 opacity-45"
          >
            <path
              fill={isDark ? "#1e3a8a" : "#dbeafe"}
              d="M0,0 L1200,0 L1200,60 C950,140 600,10 300,85 C150,120 60,95 0,70 Z"
            />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 160"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 w-full h-20 opacity-75 z-0"
          >
            <path
              fill={isDark ? "#1d4ed8" : "#93c5fd"}
              fillOpacity="0.38"
              d="M0,110 C260,40 520,145 840,95 C1010,68 1120,25 1200,50 L1200,160 L0,160 Z"
            />
          </svg>
        </>
      )}

      {heroConfig.visuals.showDotGrids && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:grid grid-cols-5 gap-2.5 absolute right-14 top-10 opacity-35"
          >
            {Array.from({ length: 20 }).map((_, idx) => (
              <span
                key={`dot-top-${idx}`}
                className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]"
              />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:grid grid-cols-6 gap-2 absolute left-[44%] bottom-14 opacity-30"
          >
            {Array.from({ length: 18 }).map((_, idx) => (
              <span
                key={`dot-mid-${idx}`}
                className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]"
              />
            ))}
          </div>
        </>
      )}

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-end">
        {/* Left Column: Mint Badge, 2-Line Headline, Accent Bar, Subtitle, Dual CTAs */}
        <div className="lg:col-span-6 space-y-5 sm:space-y-6 pb-4 lg:pb-16 self-center">
          <a
            href={heroConfig.badge.href}
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(heroConfig.badge.href);
            }}
            className={`hero-stagger inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition-transform hover:scale-[1.02] ${
              isDark
                ? "bg-emerald-950/60 text-emerald-300 border-emerald-700/40"
                : "bg-[#dff7ef] border-[#10b981]/30 text-[#0f5132]"
            }`}
          >
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ backgroundColor: heroConfig.badge.dotColor }}
              aria-hidden="true"
            />
            <span>{isBn ? heroConfig.badge.labelBn : heroConfig.badge.labelEn}</span>
          </a>

          <div className="hero-stagger space-y-4">
            <h1
              className="tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="block text-4xl sm:text-5xl lg:text-[54px] xl:text-[60px] font-extrabold leading-[1.06] text-[var(--fg)]">
                {isBn ? heroConfig.headline.line1Bn : heroConfig.headline.line1En}
              </span>
              <span className="block mt-0.5 text-4xl sm:text-5xl lg:text-[54px] xl:text-[60px] font-extrabold leading-[1.06] lg:whitespace-nowrap bg-gradient-to-r from-[#2563eb] via-[#2563eb] to-[#4f46e5] bg-clip-text text-transparent">
                {isBn ? heroConfig.headline.line2Bn : heroConfig.headline.line2En}
              </span>
            </h1>

            <div
              aria-hidden="true"
              className="h-[3px] w-14 rounded-full bg-gradient-to-r from-[#2563eb] to-[#7c3aed]"
            />
          </div>

          <p className="hero-stagger max-w-md text-sm sm:text-base leading-relaxed text-[var(--fg-muted)]">
            {isBn ? heroConfig.subtitle.bn : heroConfig.subtitle.en}
          </p>

          {/* Clickable Dual Pill CTAs matching source banner */}
          <div className="hero-stagger flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <Magnetic className="w-full sm:w-auto">
              <a
                href={heroConfig.primaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(heroConfig.primaryCta.href);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(37,99,235,0.28)] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
              >
                <span>
                  {isBn ? heroConfig.primaryCta.labelBn : heroConfig.primaryCta.labelEn}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic className="w-full sm:w-auto">
              <a
                href={heroConfig.secondaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(heroConfig.secondaryCta.href);
                }}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors shadow-xs ${
                  isDark
                    ? "border-slate-700 bg-slate-900/70 text-slate-100 hover:border-blue-400"
                    : "border-slate-800/70 bg-white/95 text-slate-900 hover:border-blue-600 hover:text-blue-700"
                }`}
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isBn ? heroConfig.secondaryCta.labelBn : heroConfig.secondaryCta.labelEn}
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Right Column: Layered Blue Circles + Portrait Flush at Bottom + 3 Clickable Feature Cards */}
        <div className="hero-stagger lg:col-span-6 relative flex flex-col lg:flex-row items-center lg:items-end justify-end lg:gap-4 lg:min-h-[430px]">
          <div className="relative flex-1 w-full max-w-[340px] sm:max-w-[370px] lg:max-w-none flex items-end justify-center">
            {/* Layered Blue Circles behind Portrait */}
            {heroConfig.visuals.showPortraitCircles && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 h-[270px] w-[270px] sm:h-[310px] sm:w-[310px] rounded-full bg-gradient-to-tr from-[#93c5fd]/45 to-[#bfdbfe]/25 flex items-center justify-center"
              >
                <div className="h-[205px] w-[205px] sm:h-[240px] sm:w-[240px] rounded-full bg-gradient-to-br from-[#3b82f6]/70 to-[#2563eb]/55" />
              </div>
            )}

            {/* Clickable Portrait Cutout anchored flush to bottom */}
            <a
              href={heroConfig.portrait.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(heroConfig.portrait.href);
              }}
              aria-label={heroConfig.portrait.alt}
              className="relative z-10 flex items-end justify-center transition-transform duration-300 hover:scale-[1.015]"
            >
              <img
                src={heroConfig.portrait.src}
                alt={heroConfig.portrait.alt}
                className="block max-h-[360px] sm:max-h-[420px] lg:max-h-[475px] xl:max-h-[515px] w-auto object-contain select-none drop-shadow-[0_14px_24px_rgba(15,23,42,0.12)]"
              />
            </a>
          </div>

          {/* Desktop: 3 Clickable Feature Cards matching source banner (Zero Overlap) */}
          <div className="hidden lg:flex shrink-0 flex-col gap-3 self-center z-20 w-[124px] xl:w-[132px] pb-6">
            {heroConfig.featureCards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(card.href);
                }}
                className={`group flex flex-col items-center text-center rounded-2xl border px-3 py-3.5 backdrop-blur-md transition-all duration-200 hover:-translate-x-0.5 hover:border-[#2563eb]/50 ${
                  isDark
                    ? "border-slate-700/80 bg-slate-900/90 shadow-lg"
                    : "border-white bg-white/95 shadow-[0_10px_28px_rgba(37,99,235,0.10)]"
                }`}
              >
                <div className="mb-1.5 transition-transform group-hover:scale-110">
                  <FeatureIcon icon={card.icon} />
                </div>
                <div className="text-xs font-bold leading-tight text-[var(--fg)]">
                  {isBn ? card.labelBn : card.labelEn}
                </div>
              </a>
            ))}
          </div>

          {/* Mobile & Tablet: 3 Clickable Feature Cards Grid */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full pt-2 pb-6 lg:hidden">
            {heroConfig.featureCards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(card.href);
                }}
                className={`flex flex-col items-center text-center rounded-2xl border px-2 py-3 shadow-xs transition-colors hover:border-[#2563eb]/50 ${
                  isDark
                    ? "border-slate-700/80 bg-slate-900/85"
                    : "border-white bg-white/95"
                }`}
              >
                <div className="mb-1">
                  <FeatureIcon icon={card.icon} />
                </div>
                <div className="text-[11px] sm:text-xs font-bold text-[var(--fg)] leading-tight">
                  {isBn ? card.labelBn : card.labelEn}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
