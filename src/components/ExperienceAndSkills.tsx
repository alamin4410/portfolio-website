"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Bot, ChevronDown, Code2, Palette, Server } from "lucide-react";
import { uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceAndSkills() {
  const { lang } = useTheme();
  const t = uiCopy[lang].experience;
  const [openIndex, setOpenIndex] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".gsap-exp-item", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-14 sm:py-20 border-t border-[var(--border)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              {t.eyebrow}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]"
              style={{ fontFamily: "var(--font-editorial-serif)" }}
            >
              {t.heading}
            </h2>
          </div>

          <div className="relative pl-6 space-y-4 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#b85635] before:via-[#b85635]/40 before:to-transparent">
            {t.items.map((exp, idx) => {
              const isOpen = openIndex === idx || idx === 0;
              return (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="gsap-exp-item relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-xs transition-all hover:border-[var(--accent)]/45"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg)] shadow-xs ${
                      idx === 0 ? "bg-[#b85635] ring-4 ring-[#b85635]/20" : "bg-[var(--fg-subtle)]"
                    }`}
                  />
                  <button
                    onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <div>
                      <div
                        className="text-base sm:text-lg font-bold text-[var(--fg)]"
                        style={{ fontFamily: "var(--font-editorial-serif)" }}
                      >
                        {exp.role}
                      </div>
                      <div className="text-xs font-mono text-[var(--fg-muted)] mt-1 tabular-nums">
                        {exp.company} · {exp.period} · {exp.location}
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[var(--fg-subtle)] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[var(--accent)]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 space-y-3 border-t border-[var(--border)]">
                      <p className="text-sm text-[var(--fg-muted)] leading-relaxed pt-2">
                        {exp.summary}
                      </p>
                      <ul className="space-y-1.5 text-xs text-[var(--fg-muted)] list-disc list-inside">
                        {exp.achievements.map((ach) => (
                          <li key={ach}>{ach}</li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-mono text-[var(--accent)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div id="skills" className="lg:col-span-6 space-y-6 scroll-mt-24">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              {t.capEyebrow}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]"
              style={{ fontFamily: "var(--font-editorial-serif)" }}
            >
              {t.capHeading}
            </h2>
          </div>

          {/* Clean 4-Row Editorial Tools Matrix (inspired by zihadhasan.web.app) */}
          <dl className="gsap-exp-item border-y border-[var(--border-strong)] divide-y divide-[var(--border)]">
            {t.skills.map((group, idx) => {
              const Icon =
                idx === 0
                  ? Code2
                  : idx === 1
                  ? Server
                  : idx === 2
                  ? Bot
                  : Palette;
              return (
                <div
                  key={group.category}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 py-5 items-baseline"
                >
                  <dt className="sm:col-span-5 flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                    <Icon className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    <span>{group.category}</span>
                  </dt>
                  <dd className="sm:col-span-7 text-sm leading-relaxed text-[var(--fg)]">
                    {group.items.join(", ")}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
