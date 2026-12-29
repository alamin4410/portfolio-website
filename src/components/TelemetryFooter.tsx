"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:•";

export function TelemetryFooter({ onOpenCommand }: { onOpenCommand: () => void }) {
  const [timeStr, setTimeStr] = useState<string>("");
  const [year, setYear] = useState<number>(2026);
  const [decodedLocation, setDecodedLocation] = useState<string>(
    portfolioData.profile.location
  );

  useEffect(() => {
    const target = portfolioData.profile.location;
    let frame = 0;
    const interval = setInterval(() => {
      setDecodedLocation(
        target
          .split("")
          .map((char, idx) => {
            if (char === " " || char === ",") return char;
            if (idx < frame) return target[idx];
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join("")
      );
      frame += 1;
      if (frame > target.length) clearInterval(interval);
    }, 35);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        setYear(now.getFullYear());
        const formatted = new Intl.DateTimeFormat("en-US", {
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
  }, []);

  return (
    <footer className="border-t border-[var(--border)] py-8 text-xs font-mono text-[var(--fg-subtle)]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>{decodedLocation}</span>
          {timeStr && (
            <>
              <span>·</span>
              <span className="text-[var(--fg-muted)]">{timeStr}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/admin" className="hover:text-[var(--accent)] transition-colors">
            Admin
          </Link>
          <button
            onClick={onOpenCommand}
            className="hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            Press{" "}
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
