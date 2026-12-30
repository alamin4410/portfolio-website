"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";

export function TelemetryFooter({ onOpenCommand }: { onOpenCommand: () => void }) {
  const { lang } = useTheme();
  const t = uiCopy[lang].footer;
  const [timeStr, setTimeStr] = useState<string>("");
  const [year, setYear] = useState<number>(2026);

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
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, [lang]);

  return (
    <footer className="border-t border-[var(--border)] pt-8 pb-20 sm:py-8 text-xs font-mono text-[var(--fg-subtle)]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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
