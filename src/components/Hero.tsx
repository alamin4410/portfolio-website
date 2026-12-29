"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Copy, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Magnetic } from "./Magnetic";
import { SocialBar } from "./SocialBar";

export function Hero() {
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
    <section id="about" className="pt-16 pb-14 sm:pt-24 sm:pb-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="space-y-7"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-muted)]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>{portfolioData.profile.availability}</span>
        </div>

        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            {portfolioData.profile.name} · {portfolioData.profile.role}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.24] text-[var(--fg)] max-w-3xl">
            {portfolioData.profile.headlinePrefix}{" "}
            <span className="relative inline-block text-[var(--accent)]">
              {portfolioData.profile.headlineHighlight}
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
                  transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
                />
              </svg>
            </span>{" "}
            {portfolioData.profile.headlineSuffix}
          </h1>
        </div>

        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5 text-xs">
            <button
              onClick={() => setBioMode("short")}
              className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                bioMode === "short"
                  ? "bg-[var(--bg-elevated)] text-[var(--fg)] shadow-xs"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              Short Bio
            </button>
            <button
              onClick={() => setBioMode("detailed")}
              className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                bioMode === "detailed"
                  ? "bg-[var(--bg-elevated)] text-[var(--fg)] shadow-xs"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              Full Story
            </button>
          </div>

          {bioMode === "short" ? (
            <p className="text-base sm:text-lg leading-relaxed text-[var(--fg-muted)]">
              {portfolioData.profile.shortBio}
            </p>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-2.5 text-sm sm:text-base leading-relaxed text-[var(--fg-muted)]"
            >
              {portfolioData.profile.detailedBio.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </motion.div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] shadow-sm transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Hire Me / Start a Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Magnetic>

          <Magnetic>
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  <span>Copied Email!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>{portfolioData.profile.email}</span>
                </>
              )}
            </button>
          </Magnetic>
        </div>

        <div className="pt-1">
          <SocialBar showLabels />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[var(--border)]">
          {portfolioData.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/60 px-4 py-3"
            >
              <div className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--fg)]">
                {m.value}
              </div>
              <div className="text-xs text-[var(--fg-muted)] mt-0.5">{m.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
