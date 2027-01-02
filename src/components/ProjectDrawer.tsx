"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, FolderGit2, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { bnProjectOverrides, uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";

export function ProjectDrawer({
  project,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
  onClose,
}: {
  project: ProjectItem | null;
  currentIndex?: number;
  totalCount?: number;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
}) {
  const { lang } = useTheme();
  const t = uiCopy[lang].projects;

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose, onPrev, onNext]);

  const localized =
    project && lang === "bn" && bnProjectOverrides[project.id]
      ? { ...project, ...bnProjectOverrides[project.id] }
      : project;

  return (
    <AnimatePresence>
      {localized && (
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
            aria-label={`${localized.title} case study`}
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-xl overflow-y-auto border-l border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[var(--border)]">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--accent)]">
                  {typeof currentIndex === "number" && typeof totalCount === "number" && totalCount > 1 && (
                    <>
                      <span className="tabular-nums font-semibold text-[var(--fg)]">
                        {currentIndex + 1} of {totalCount}
                      </span>
                      <span>·</span>
                    </>
                  )}
                  <span>{t.categories[localized.category]}</span>
                  <span>·</span>
                  <span className="tabular-nums">{localized.year}</span>
                  <span>·</span>
                  <span>{localized.metric}</span>
                </div>
                <h2
                  className="text-2xl font-bold text-[var(--fg)]"
                  style={{ fontFamily: "var(--font-editorial-serif)" }}
                >
                  {localized.title}
                </h2>
                <p className="text-sm text-[var(--fg-muted)]">{localized.tagline}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {onPrev && onNext && totalCount && totalCount > 1 && (
                  <>
                    <button
                      onClick={onPrev}
                      aria-label="Previous project (Left Arrow)"
                      className="rounded-full border border-[var(--border)] p-2 text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--fg)] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={onNext}
                      aria-label="Next project (Right Arrow)"
                      className="rounded-full border border-[var(--border)] p-2 text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--fg)] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close case study drawer"
                  className="rounded-full border border-[var(--border)] p-2 text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--fg)] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="py-6 space-y-6">
              <div className="space-y-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                  {t.drawerProblem}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                  {localized.problem}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                  {t.drawerSolution}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                  {localized.solution}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-4 space-y-1.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                  {t.drawerImpact}
                </h3>
                <p className="text-sm font-medium text-[var(--fg)]">{localized.impact}</p>
              </div>

              {localized.highlights.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                    {t.drawerHighlights}
                  </h3>
                  <ul className="space-y-2">
                    {localized.highlights.map((item) => (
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
                  {t.drawerStack}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {localized.stack.map((tech) => (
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
              {localized.liveUrl && localized.liveUrl !== localized.githubUrl && (
                <a
                  href={localized.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition-opacity hover:opacity-90"
                >
                  <span>{t.viewLive}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              <a
                href={localized.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>{t.sourceCode}</span>
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
