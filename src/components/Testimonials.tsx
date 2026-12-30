"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Quote } from "lucide-react";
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {t.items.map((item, idx) => (
            <figure
              key={item.author}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-xs space-y-5"
            >
              <blockquote className="space-y-3">
                <div className="flex items-center justify-between">
                  <Quote className="w-5 h-5 text-[var(--accent)] opacity-75" aria-hidden="true" />
                  <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-mono text-[var(--fg-muted)]">
                    {item.projectTag}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--fg)]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </blockquote>

              <figcaption className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
                <div>
                  <div className="text-sm font-semibold text-[var(--fg)]">{item.author}</div>
                  <div className="text-xs text-[var(--fg-muted)]">
                    {item.role}, {item.company}
                  </div>
                </div>
                <a
                  href={portfolioData.testimonials[idx]?.linkedinUrl || "https://www.linkedin.com/in/alaminru611/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
