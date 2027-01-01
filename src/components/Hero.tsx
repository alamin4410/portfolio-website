"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";
import { Magnetic } from "./Magnetic";
import { SocialBar } from "./SocialBar";
import { HeroWebGLCanvas } from "./HeroWebGLCanvas";

export function Hero() {
  const { lang, theme } = useTheme();
  const t = uiCopy[lang].hero;
  const heroRef = useRef<HTMLElement>(null);
  const isDark = theme === "dark";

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
      className={`relative mt-4 sm:mt-6 overflow-hidden rounded-[2rem] border border-[var(--border)] px-5 pt-8 pb-6 sm:px-10 sm:pt-12 sm:pb-0 lg:px-12 lg:pt-14 ${
        isDark
          ? "bg-gradient-to-br from-[#0f172a] via-[#111c36] to-[#132042]"
          : "bg-gradient-to-br from-[#f6f9ff] via-[#eef4ff] to-[#e4edff]"
      } shadow-xs`}
    >
      <HeroWebGLCanvas />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
        {/* Left Column: Clean Bold Gradient Headline, Subtitle, Dual Pill CTAs */}
        <div className="lg:col-span-6 space-y-5 sm:space-y-6 lg:pb-14">
          <h1
            className="hero-stagger tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="block text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.08] text-[var(--fg)]">
              {lang === "bn" ? t.headlineEcho : "Crafting"}
            </span>
            <span className="block mt-0.5 text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.08] bg-gradient-to-r from-[#2563eb] via-[#2563eb] to-[#4f46e5] bg-clip-text text-transparent">
              {lang === "bn"
                ? t.headlineSolid
                : "High-Converting Web Products."}
            </span>
          </h1>

          <p className="hero-stagger max-w-lg text-sm sm:text-base leading-relaxed text-[var(--fg-muted)]">
            {t.shortBio}
          </p>

          {/* Dual Pill CTAs matching Modern Tech Minimal */}
          <div className="hero-stagger flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <Magnetic className="w-full sm:w-auto">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(37,99,235,0.28)] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
              >
                <span>{t.hireMe}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic className="w-full sm:w-auto">
              <a
                href="#projects"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors shadow-xs ${
                  isDark
                    ? "border-slate-700 bg-slate-900/70 text-slate-100 hover:border-blue-400"
                    : "border-slate-200 bg-white/95 text-slate-800 hover:border-blue-400 hover:text-blue-700"
                }`}
              >
                <span>
                  {lang === "bn" ? "আমার কাজ দেখুন" : "Explore My Work"}
                </span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>

          {/* Social Links Bar */}
          <div className="hero-stagger pt-1">
            <SocialBar showLabels />
          </div>
        </div>

        {/* Right Column: Frameless Organic Blob + Portrait + 3 Floating Metric Cards */}
        <div className="hero-stagger lg:col-span-6 relative flex flex-col items-center justify-end lg:min-h-[430px]">
          <div className="relative w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[430px] flex items-end justify-center">
            {/* Layered Organic Periwinkle/Blue Blob behind Portrait */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 420"
              className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] sm:w-[390px] lg:w-[410px] h-auto"
            >
              <defs>
                <linearGradient id="heroBlobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0.32" />
                </linearGradient>
              </defs>
              <path
                fill="url(#heroBlobGrad)"
                d="M337.5,274.5Q304,349,224,361.5Q144,374,89,317Q34,260,55,179.5Q76,99,153.5,67Q231,35,301,85.5Q371,136,337.5,274.5Z"
              />
              <path
                fill="#3b82f6"
                fillOpacity="0.14"
                d="M312,262Q282,324,212,333Q142,342,102,286Q62,230,84,166Q106,102,171,82Q236,62,289,111Q342,160,312,262Z"
              />
            </svg>

            {/* Frameless Portrait Cutout or Matching Studio Bust Silhouette */}
            <div className="relative z-10 flex items-end justify-center w-full pt-4">
              {portfolioData.profile.portraitUrl ? (
                <img
                  src={portfolioData.profile.portraitUrl}
                  alt={portfolioData.profile.name}
                  className="max-h-[380px] sm:max-h-[410px] w-auto object-contain drop-shadow-[0_18px_32px_rgba(15,23,42,0.18)]"
                />
              ) : (
                <svg
                  role="img"
                  aria-label={`${portfolioData.profile.name} portrait silhouette`}
                  viewBox="0 0 320 360"
                  className="w-[260px] sm:w-[300px] lg:w-[315px] h-auto drop-shadow-[0_16px_28px_rgba(30,58,138,0.18)]"
                >
                  <defs>
                    <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1e3a8a" />
                      <stop offset="100%" stopColor="#172554" />
                    </linearGradient>
                    <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#dbeafe" />
                    </linearGradient>
                  </defs>
                  {/* Suit Shoulders & Torso */}
                  <path
                    d="M42,360 C46,272 88,236 160,236 C232,236 274,272 278,360 Z"
                    fill="url(#suitGrad)"
                  />
                  {/* Crisp White Shirt V-Collar */}
                  <polygon points="124,236 196,236 160,332" fill="url(#shirtGrad)" />
                  {/* Suit Lapels */}
                  <polygon points="124,236 146,326 105,288" fill="#1e40af" opacity="0.85" />
                  <polygon points="196,236 174,326 215,288" fill="#1e40af" opacity="0.85" />
                  {/* Neck & Head Silhouette */}
                  <rect x="142" y="196" width="36" height="46" rx="16" fill="#cbd5e1" />
                  <ellipse cx="160" cy="144" rx="48" ry="58" fill="#e2e8f0" />
                  {/* Hairline */}
                  <path
                    d="M112,134 C112,88 208,84 208,134 C198,110 176,104 156,106 C134,108 120,118 112,134 Z"
                    fill="#1e293b"
                  />
                  {/* Subtle Glasses Frame */}
                  <rect
                    x="126"
                    y="134"
                    width="28"
                    height="18"
                    rx="6"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="2.8"
                  />
                  <rect
                    x="166"
                    y="134"
                    width="28"
                    height="18"
                    rx="6"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="2.8"
                  />
                  <line x1="154" y1="142" x2="166" y2="142" stroke="#334155" strokeWidth="2.6" />
                </svg>
              )}
            </div>

            {/* Desktop Floating Metric Cards on Right Edge (exact match to screenshot) */}
            <div className="hidden lg:flex flex-col gap-3 absolute -right-2 xl:-right-4 top-1/2 -translate-y-1/2 z-20">
              {t.metrics.slice(0, 3).map((m) => (
                <div
                  key={m.label}
                  className={`min-w-[146px] rounded-2xl border px-4 py-3 backdrop-blur-md transition-transform hover:-translate-x-1 ${
                    isDark
                      ? "border-slate-700/80 bg-slate-900/85 shadow-lg"
                      : "border-white/90 bg-white/90 shadow-[0_10px_28px_rgba(37,99,235,0.1)]"
                  }`}
                >
                  <div className="text-xl font-extrabold tracking-tight text-[var(--fg)]">
                    {m.value}
                  </div>
                  <div className="text-[11px] font-medium text-[var(--fg-muted)] mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Metrics Grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 w-full pt-4 pb-2 lg:hidden">
            {t.metrics.map((m) => (
              <div
                key={m.label}
                className={`rounded-xl border px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-xs ${
                  isDark
                    ? "border-slate-700/80 bg-slate-900/80"
                    : "border-white/90 bg-white/90"
                }`}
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
      </div>
    </section>
  );
}
