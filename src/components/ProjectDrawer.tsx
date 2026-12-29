"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, FolderGit2, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectDrawer({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-xl overflow-y-auto border-l border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[var(--border)]">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent)]">
                  <span>{project.category}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                  <span>·</span>
                  <span>{project.metric}</span>
                </div>
                <h2 className="text-2xl font-bold text-[var(--fg)]">{project.title}</h2>
                <p className="text-sm text-[var(--fg-muted)]">{project.tagline}</p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close case study drawer"
                className="rounded-full border border-[var(--border)] p-2 text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--fg)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-6 space-y-6">
              <div className="space-y-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                  The Problem
                </h3>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                  {project.problem}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                  Engineering & Design Solution
                </h3>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                  {project.solution}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-4 space-y-1.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                  Measurable Impact
                </h3>
                <p className="text-sm font-medium text-[var(--fg)]">{project.impact}</p>
              </div>

              {project.highlights.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--fg-muted)]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-mono text-[var(--fg-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition-opacity hover:opacity-90"
              >
                <span>View Live Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
