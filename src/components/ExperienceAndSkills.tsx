"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ExperienceAndSkills() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="experience" className="py-14 sm:py-20 border-t border-[var(--border)]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              Track Record
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
              Experience
            </h2>
          </div>

          <div className="space-y-3">
            {portfolioData.experience.map((exp, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden transition-colors hover:border-[var(--border-strong)]"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <div>
                      <div className="text-base font-semibold text-[var(--fg)]">
                        {exp.role}
                      </div>
                      <div className="text-xs font-mono text-[var(--fg-muted)] mt-1">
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

        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
              Core Stack
            </h2>
          </div>

          <div className="space-y-4">
            {portfolioData.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 space-y-2.5"
              >
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--fg)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
