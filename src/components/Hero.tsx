"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight, Code2, Star, Users } from "lucide-react";
import { heroConfig, type HeroMetricIcon } from "@/data/heroConfig";
import { useTheme } from "./ThemeProvider";
import { Magnetic } from "./Magnetic";
import { SocialBar } from "./SocialBar";
import { HeroWebGLCanvas } from "./HeroWebGLCanvas";

function MetricIcon({ icon }: { icon: HeroMetricIcon }) {
  switch (icon) {
    case "code":
      return <Code2 className="w-4 h-4 text-[#2563eb]" aria-hidden="true" />;
    case "users":
      return <Users className="w-4 h-4 text-[#2563eb]" aria-hidden="true" />;
    case "star":
      return <Star className="w-4 h-4 text-[#2563eb] fill-[#2563eb]" aria-hidden="true" />;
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
      className={`relative mt-4 sm:mt-6 overflow-hidden rounded-[2rem] border border-[var(--border)] px-5 pt-8 pb-6 sm:px-10 sm:pt-10 sm:pb-0 lg:px-12 lg:pt-12 ${
        isDark
          ? "bg-gradient-to-br from-[#0f172a] via-[#111c36] to-[#132042]"
          : "bg-gradient-to-br from-[#f8fbff] via-[#f1f6ff] to-[#e4eeff]"
      } shadow-xs`}
    >
      {/* Optional 3D WebGL Node Constellation Backdrop */}
      {heroConfig.visuals.showWebGL && <HeroWebGLCanvas />}

      {/* Optional Soft Wave & Dot-Grid Accents matching the banner */}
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
            className="pointer-events-none absolute bottom-0 left-0 w-full h-20 opacity-65"
          >
            <path
              fill={isDark ? "#1d4ed8" : "#93c5fd"}
              fillOpacity="0.35"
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
            className="pointer-events-none hidden sm:grid grid-cols-6 gap-2 absolute left-[44%] bottom-20 opacity-30"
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

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
        {/* Left Column: Clickable Status Badge, 3-line Gradient Headline, Subtitle, Dual CTAs */}
        <div className="lg:col-span-6 space-y-5 sm:space-y-6 lg:pb-14">
          <a
            href={heroConfig.badge.href}
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(heroConfig.badge.href);
            }}
            className={`hero-stagger inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-transform hover:scale-[1.02] ${
              isDark
                ? "bg-emerald-950/60 text-emerald-300 border border-emerald-700/40"
                : "bg-[#dff7ef] text-[#0f5132]"
            }`}
          >
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ backgroundColor: heroConfig.badge.dotColor }}
              aria-hidden="true"
            />
            <span>{isBn ? heroConfig.badge.labelBn : heroConfig.badge.labelEn}</span>
          </a>

          <h1
            className="hero-stagger tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="block text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.06] text-[var(--fg)]">
              {isBn ? heroConfig.headline.line1Bn : heroConfig.headline.line1En}
            </span>
            <span className="block text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.06] bg-gradient-to-r from-[#2563eb] via-[#2563eb] to-[#4f46e5] bg-clip-text text-transparent">
              {isBn ? heroConfig.headline.line2Bn : heroConfig.headline.line2En}
            </span>
            <span className="block text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.06] bg-gradient-to-r from-[#2563eb] to-[#4f46e5] bg-clip-text text-transparent">
              {isBn ? heroConfig.headline.line3Bn : heroConfig.headline.line3En}
            </span>
          </h1>

          <p className="hero-stagger max-w-lg text-sm sm:text-base leading-relaxed text-[var(--fg-muted)]">
            {isBn ? heroConfig.subtitle.bn : heroConfig.subtitle.en}
          </p>

          {/* Clickable Dual Pill CTAs */}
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
                    : "border-slate-300 bg-white/95 text-slate-800 hover:border-blue-500 hover:text-blue-700"
                }`}
              >
                <span>
                  {isBn ? heroConfig.secondaryCta.labelBn : heroConfig.secondaryCta.labelEn}
                </span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>

          {/* Clickable Social Links Bar */}
          <div className="hero-stagger pt-1">
            <SocialBar showLabels />
          </div>
        </div>

        {/* Right Column: Layered Blue Circles + Real Portrait + Non-overlapping 3 Metric Cards */}
        <div className="hero-stagger lg:col-span-6 relative flex flex-col lg:flex-row items-center lg:items-end justify-end lg:gap-4 lg:min-h-[440px]">
          <div className="relative flex-1 w-full max-w-[340px] sm:max-w-[360px] lg:max-w-none flex items-end justify-center">
            {/* Layered Blue Circles behind Portrait */}
            {heroConfig.visuals.showPortraitCircles && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 h-[270px] w-[270px] sm:h-[310px] sm:w-[310px] rounded-full bg-gradient-to-tr from-[#93c5fd]/45 to-[#bfdbfe]/25 flex items-center justify-center"
              >
                <div className="h-[205px] w-[205px] sm:h-[240px] sm:w-[240px] rounded-full bg-gradient-to-br from-[#3b82f6]/65 to-[#2563eb]/50" />
              </div>
            )}

            {/* Clickable Portrait Cutout */}
            <a
              href={heroConfig.portrait.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(heroConfig.portrait.href);
              }}
              aria-label={heroConfig.portrait.alt}
              className="relative z-10 flex items-end justify-center pt-2 transition-transform duration-300 hover:scale-[1.015]"
            >
              <img
                src={heroConfig.portrait.src}
                alt={heroConfig.portrait.alt}
                className="max-h-[350px] sm:max-h-[400px] lg:max-h-[425px] w-auto object-contain select-none drop-shadow-[0_14px_24px_rgba(15,23,42,0.12)]"
              />
            </a>
          </div>

          {/* Desktop: Compact, Separate Column for 3 Clickable Metric Cards (Zero Portrait Overlap) */}
          <div className="hidden lg:flex shrink-0 flex-col gap-2.5 self-center z-20 w-[116px] xl:w-[124px]">
            {heroConfig.metricCards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(card.href);
                }}
                className={`group flex flex-col items-center text-center rounded-xl border px-2.5 py-2.5 backdrop-blur-md transition-all duration-200 hover:-translate-x-0.5 hover:border-[#2563eb]/50 ${
                  isDark
                    ? "border-slate-700/80 bg-slate-900/90 shadow-lg"
                    : "border-white bg-white/95 shadow-[0_8px_24px_rgba(37,99,235,0.10)]"
                }`}
              >
                <div className="mb-1 transition-transform group-hover:scale-110">
                  <MetricIcon icon={card.icon} />
                </div>
                <div className="text-lg font-extrabold tracking-tight leading-none text-[var(--fg)]">
                  {card.value}
                </div>
                <div className="text-[10px] font-medium text-[var(--fg-muted)] mt-1 leading-tight">
                  {isBn ? card.labelBn : card.labelEn}
                </div>
              </a>
            ))}
          </div>

          {/* Mobile & Tablet: Clickable Metric Cards Grid */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full pt-4 pb-2 lg:hidden">
            {heroConfig.metricCards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(card.href);
                }}
                className={`flex flex-col items-center text-center rounded-2xl border px-2.5 py-3 shadow-xs transition-colors hover:border-[#2563eb]/50 ${
                  isDark
                    ? "border-slate-700/80 bg-slate-900/85"
                    : "border-white bg-white/95"
                }`}
              >
                <div className="mb-1">
                  <MetricIcon icon={card.icon} />
                </div>
                <div className="text-base sm:text-xl font-extrabold tracking-tight text-[var(--fg)]">
                  {card.value}
                </div>
                <div className="text-[10px] sm:text-xs font-medium text-[var(--fg-muted)] mt-0.5 leading-tight">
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
