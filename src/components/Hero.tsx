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
      return <Settings className="w-6 h-6 text-[#4d6254]" aria-hidden="true" />;
    case "bot":
      return <Bot className="w-6 h-6 text-[#b85635]" aria-hidden="true" />;
    case "globe":
      return <Globe className="w-6 h-6 text-[#4d6254]" aria-hidden="true" />;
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
  const { theme } = useTheme();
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
      className={`relative -mt-[68px] sm:-mt-[76px] pt-[84px] sm:pt-[96px] lg:pt-[108px] pb-0 overflow-hidden border-b border-[var(--border)] ${
        isDark
          ? "bg-gradient-to-br from-[#0f1713] via-[#131e19] to-[#17241e]"
          : "bg-[#f6f2eb]"
      }`}
    >
      {/* Optional 3D WebGL Node Constellation Backdrop */}
      {heroConfig.visuals.showWebGL && <HeroWebGLCanvas />}

      {/* Organic Sage-Green Waves matching Editorial Botanical design */}
      {heroConfig.visuals.showWaves && (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 500 320"
            className="pointer-events-none absolute top-0 right-0 w-[260px] sm:w-[380px] lg:w-[440px] h-auto opacity-85"
          >
            <path
              fill={isDark ? "#1e3328" : "#dce5d8"}
              d="M210,0 L500,0 L500,260 C420,255 370,195 365,130 C360,72 285,55 210,0 Z"
            />
            <path
              fill="none"
              stroke={isDark ? "#4a6b57" : "#98ab96"}
              strokeWidth="1.5"
              d="M175,0 C240,65 320,62 340,130 C360,198 430,248 500,252"
            />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 460 220"
            className="pointer-events-none absolute bottom-0 left-0 w-[220px] sm:w-[340px] lg:w-[400px] h-auto opacity-85 z-0"
          >
            <path
              fill={isDark ? "#1e3328" : "#dce5d8"}
              d="M0,45 C75,55 115,125 185,145 C255,165 280,195 310,220 L0,220 Z"
            />
            <path
              fill="none"
              stroke={isDark ? "#4a6b57" : "#98ab96"}
              strokeWidth="1.5"
              d="M0,18 C95,28 128,118 205,138 C280,158 315,195 350,220"
            />
          </svg>
        </>
      )}

      {/* Subtle Warm Taupe Dot Grids */}
      {heroConfig.visuals.showDotGrids && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:grid grid-cols-6 gap-2.5 absolute right-[24%] top-28 opacity-45"
          >
            {Array.from({ length: 24 }).map((_, idx) => (
              <span
                key={`dot-top-${idx}`}
                className="h-1.5 w-1.5 rounded-full bg-[#c9bfb0]"
              />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:grid grid-cols-6 gap-2.5 absolute left-[34%] bottom-10 opacity-45"
          >
            {Array.from({ length: 24 }).map((_, idx) => (
              <span
                key={`dot-mid-${idx}`}
                className="h-1.5 w-1.5 rounded-full bg-[#c9bfb0]"
              />
            ))}
          </div>
        </>
      )}

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
        {/* Left Column: Sage Pill Badge, Editorial Serif Headline, Terracotta Bar, Subtitle, Forest/Terracotta CTAs */}
        <div className="lg:col-span-6 space-y-5 sm:space-y-6 pb-4 lg:pb-16 self-center">
          <a
            href={heroConfig.badge.href}
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(heroConfig.badge.href);
            }}
            className={`hero-stagger inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-[11px] font-medium tracking-wider transition-transform hover:scale-[1.02] ${
              isDark
                ? "bg-[#1a2c23] text-[#d5e0d4] border-[#324d3f]"
                : "bg-[#e7ede5] border-[#c2cebe] text-[#2a3f33]"
            }`}
          >
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0 bg-[#b85635]"
              aria-hidden="true"
            />
            <span>{heroConfig.badge.labelEn}</span>
          </a>

          <div className="hero-stagger space-y-4">
            <h1
              className="tracking-tight"
              style={{ fontFamily: "var(--font-editorial-serif)" }}
            >
              <span className="block text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-bold leading-[1.08] text-[var(--fg)]">
                {heroConfig.headline.line1En}
              </span>
              <span className="block mt-1 text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-bold leading-[1.08] lg:whitespace-nowrap text-[#b85635]">
                {heroConfig.headline.line2En}
              </span>
            </h1>

            <div
              aria-hidden="true"
              className="h-[2.5px] w-14 rounded-full bg-[#b85635]"
            />
          </div>

          <p className="hero-stagger max-w-md text-sm sm:text-base leading-relaxed text-[var(--fg-muted)]">
            {heroConfig.subtitle.en}
          </p>

          {/* Clickable Dual Pill CTAs matching Editorial Botanical design */}
          <div className="hero-stagger flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
            <Magnetic className="w-full sm:w-auto">
              <a
                href={heroConfig.primaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(heroConfig.primaryCta.href);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1b3b2b] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.02] hover:bg-[#142d20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b3b2b]"
              >
                <span>{heroConfig.primaryCta.labelEn}</span>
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
                    ? "border-[#b85635]/60 bg-[#18251e] text-[#e89d82] hover:border-[#b85635]"
                    : "border-[#b85635]/55 bg-[#faf7f2] text-[#b85635] hover:bg-[#b85635]/5"
                }`}
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{heroConfig.secondaryCta.labelEn}</span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Right Column: Botanical Arch + Leaves + Full-Res Portrait + 3 Warm Cream Cards */}
        <div className="hero-stagger lg:col-span-6 relative flex flex-col lg:flex-row items-center lg:items-end justify-end lg:gap-5 lg:min-h-[470px]">
          <div className="relative flex-1 w-full max-w-[360px] sm:max-w-[400px] lg:max-w-none flex items-end justify-center">
            {/* Botanical Arch Backdrop behind Portrait */}
            {heroConfig.visuals.showPortraitCircles && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[330px] w-[265px] sm:h-[395px] sm:w-[310px] lg:h-[430px] lg:w-[330px] rounded-t-full overflow-hidden ${
                  isDark
                    ? "bg-gradient-to-b from-[#284034] via-[#2b362f] to-[#4a3529]"
                    : "bg-gradient-to-b from-[#bccab8] via-[#d2d0bf] to-[#e6c4a4]"
                }`}
              >
                {/* Delicate Botanical Leaf Silhouettes inside the Arch */}
                <svg
                  viewBox="0 0 200 220"
                  className="absolute -left-4 top-20 w-32 h-auto opacity-30 text-[#fdfaf5]"
                  fill="currentColor"
                >
                  <path d="M55,180 C55,120 75,70 110,25 C102,65 110,115 80,175 Z" />
                  <path d="M62,135 C35,115 22,90 15,65 C42,78 58,100 66,125 Z" />
                  <path d="M72,100 C95,82 115,68 135,55 C120,82 98,98 76,110 Z" />
                </svg>
                <svg
                  viewBox="0 0 200 220"
                  className="absolute -right-2 top-14 w-36 h-auto opacity-30 text-[#5d735e]"
                  fill="currentColor"
                >
                  <path d="M130,190 C125,130 105,80 75,30 C95,70 98,125 112,185 Z" />
                  <path d="M116,130 C145,112 165,90 175,65 C150,76 130,98 118,122 Z" />
                  <path d="M102,95 C80,75 62,55 48,38 C68,48 86,68 104,88 Z" />
                </svg>
              </div>
            )}

            {/* Outer Botanical Leaf Branch peeking left & right of Arch */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 140"
              className="pointer-events-none hidden sm:block absolute left-2 lg:left-4 bottom-24 w-20 h-auto opacity-45 text-[#9a8e7c]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M75,130 C68,90 52,55 25,20" />
              <path d="M58,85 C38,78 24,68 16,56 C32,58 46,68 58,85 Z" />
              <path d="M46,60 C28,50 18,38 14,25 C28,32 40,44 46,60 Z" />
              <path d="M62,92 C78,80 90,68 96,55 C82,60 70,74 62,92 Z" />
            </svg>

            {/* Clickable Full-Resolution Portrait Cutout anchored flush to bottom */}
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
                className="block max-h-[370px] sm:max-h-[430px] lg:max-h-[485px] xl:max-h-[520px] w-auto object-contain select-none drop-shadow-[0_14px_24px_rgba(27,59,43,0.14)]"
              />
            </a>
          </div>

          {/* Desktop: 3 Warm Cream Floating Feature Cards */}
          <div className="hidden lg:flex shrink-0 flex-col gap-3.5 self-center z-20 w-[134px] xl:w-[140px] pb-6">
            {heroConfig.featureCards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(card.href);
                }}
                className={`group flex flex-col items-center text-center rounded-2xl border px-3 py-4 backdrop-blur-md transition-all duration-200 hover:-translate-x-0.5 hover:border-[#b85635]/50 ${
                  isDark
                    ? "border-[#2a3f34] bg-[#16221c]/90 shadow-lg"
                    : "border-[#e6dfd3] bg-[#faf7f2]/95 shadow-[0_10px_28px_rgba(27,59,43,0.06)]"
                }`}
              >
                <div className="mb-1.5 transition-transform group-hover:scale-110">
                  <FeatureIcon icon={card.icon} />
                </div>
                <div className="text-xs font-bold leading-tight text-[var(--fg)]">
                  {card.labelEn}
                </div>
              </a>
            ))}
          </div>

          {/* Mobile & Tablet: 3 Warm Cream Feature Cards Grid */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full pt-2 pb-6 lg:hidden">
            {heroConfig.featureCards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(card.href);
                }}
                className={`flex flex-col items-center text-center rounded-2xl border px-2 py-3 shadow-xs transition-colors hover:border-[#b85635]/50 ${
                  isDark
                    ? "border-[#2a3f34] bg-[#16221c]/90"
                    : "border-[#e6dfd3] bg-[#faf7f2]/95"
                }`}
              >
                <div className="mb-1">
                  <FeatureIcon icon={card.icon} />
                </div>
                <div className="text-[11px] sm:text-xs font-bold text-[var(--fg)] leading-tight">
                  {card.labelEn}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
