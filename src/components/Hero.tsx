"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Copy, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";
import { Magnetic } from "./Magnetic";
import { SocialBar } from "./SocialBar";

export function Hero() {
  const { lang } = useTheme();
  const t = uiCopy[lang].hero;
  const [bioMode, setBioMode] = useState<"short" | "detailed">("short");
  const [copied, setCopied] = useState(false);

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
    <section id="about" className="pt-8 pb-10 sm:pt-14 sm:pb-16 lg:pt-22 lg:pb-20">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="space-y-5 sm:space-y-6 lg:space-y-7"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-medium text-[var(--fg-muted)] shadow-xs">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="truncate">{t.availability}</span>
        </div>

        <div className="space-y-2.5 sm:space-y-3">
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest text-[var(--accent)]">
            {t.nameRole}
          </p>
          <h1 className="text-[27px] leading-[1.2] sm:text-4xl sm:leading-[1.2] lg:text-5xl lg:leading-[1.18] font-bold tracking-tight text-[var(--fg)] max-w-3xl">
            {t.headlinePrefix}{" "}
            <span className="relative inline-block text-[var(--accent)]">
              {t.headlineHighlight}
              <svg
                viewBox="0 0 320 14"
                fill="none"
                className="hidden sm:block absolute -bottom-1.5 left-0 w-full h-2.5 text-[var(--accent)]/80"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M2 10.5C75 3.5 190 2 318 9.5"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
                />
              </svg>
            </span>{" "}
            {t.headlineSuffix}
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
      </motion.div>
    </section>
  );
}
