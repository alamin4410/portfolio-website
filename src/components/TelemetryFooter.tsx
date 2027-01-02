"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { navbarConfig } from "@/data/heroConfig";
import { uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";

export function TelemetryFooter({ onOpenCommand }: { onOpenCommand: () => void }) {
  const { lang } = useTheme();
  const t = uiCopy[lang].footer;
  const [timeStr, setTimeStr] = useState<string>("");
  const [year, setYear] = useState<number>(2027);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        setYear(now.getFullYear());
        const formatted = new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-US", {
          timeZone: portfolioData.profile.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, [lang]);

  return (
    <footer className="border-t border-[var(--border)] pt-10 pb-20 sm:py-10 text-xs text-[var(--fg-subtle)] space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] text-xs font-extrabold text-white shadow-xs">
            {navbarConfig.brandInitials}
          </span>
          <div>
            <div className="text-sm font-bold text-[var(--fg)]">
              {portfolioData.profile.name}
            </div>
            <div className="text-[11px] font-mono text-[var(--fg-muted)]">
              {lang === "bn"
                ? "এআই অটোমেশন ও ফুল-স্ট্যাক ইঞ্জিনিয়ার"
                : "AI Automation & Full-Stack Engineer"}
            </div>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--fg-muted)]">
          {navbarConfig.links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hover:text-[var(--accent)] transition-colors"
            >
              {lang === "bn" ? link.labelBn : link.labelEn}
            </a>
          ))}
          <a
            href="#automation"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("automation")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hover:text-[var(--accent)] transition-colors"
          >
            {lang === "bn" ? "অটোমেশন" : "Sandbox"}
          </a>
        </nav>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          <span>{lang === "bn" ? "উপরে ফিরুন" : "Back to Top"}</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>{t.location}</span>
          {timeStr && (
            <>
              <span>·</span>
              <span className="text-[var(--fg-muted)]">{timeStr}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/admin" className="hover:text-[var(--accent)] transition-colors">
            {t.admin}
          </Link>
          <button
            onClick={onOpenCommand}
            className="hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            {t.press}{" "}
            <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px]">
              Ctrl+K
            </kbd>
          </button>
          <span>
            © {year} {portfolioData.profile.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
