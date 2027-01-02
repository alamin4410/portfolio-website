"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";

export function Testimonials() {
  const { lang } = useTheme();
  const t = uiCopy[lang].testimonials;

  return (
    <section className="py-12 border-t border-[var(--border)]">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.16 }}
        className="space-y-6"
      >
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            {t.eyebrow}
          </p>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--fg)]">
            {t.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {t.items.map((item, idx) => (
            <figure
              key={item.author}
              className="relative overflow-hidden flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-xs space-y-5 transition-all hover:border-[#2563eb]/45"
            >
              <blockquote className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star key={sIdx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-mono font-medium text-[var(--accent)]">
                    {item.projectTag}
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--fg)]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </blockquote>

              <figcaption className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#4f46e5] text-xs font-bold text-white shadow-xs">
                    {item.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[var(--fg)]">{item.author}</div>
                    <div className="text-xs text-[var(--fg-muted)]">
                      {item.role}, {item.company}
                    </div>
                  </div>
                </div>
                <a
                  href={portfolioData.testimonials[idx]?.linkedinUrl || "https://www.linkedin.com/in/alaminru611/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-mono text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </figcaption>
              <Quote
                className="pointer-events-none absolute right-5 bottom-14 w-14 h-14 text-[var(--accent)] opacity-[0.05]"
                aria-hidden="true"
              />
            </figure>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
