"use client";

import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Bot, FolderGit2, Layers, LayoutGrid, Sparkles } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/data/portfolio";
import { bnProjectOverrides, uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Web Apps",
  "AI & Automation",
  "UI/UX",
];

export function ProjectGrid({
  projects,
  onSelectProject,
}: {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}) {
  const { lang } = useTheme();
  const t = uiCopy[lang].projects;
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".gsap-project-card", {
        y: 30,
        opacity: 0,
        scale: 0.98,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [activeCategory], revertOnUpdate: true }
  );

  const localizedProjects = projects.map((p) => {
    if (lang === "bn" && bnProjectOverrides[p.id]) {
      return { ...p, ...bnProjectOverrides[p.id] };
    }
    return p;
  });

  const filteredProjects =
    activeCategory === "All"
      ? localizedProjects
      : localizedProjects.filter((p) => p.category === activeCategory);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-14 sm:py-20 border-t border-[var(--border)]"
    >
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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

          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-1"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? "text-[var(--fg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] shadow-xs -z-10"
                    />
                  )}
                  {t.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={activeCategory}
          className="focus-blur-in divide-y divide-[var(--border-strong)] border-y border-[var(--border-strong)]"
        >
          {filteredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className="gsap-project-card grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-10 sm:py-12 items-center"
              >
                {/* 7-Col Clickable Visual Showcase Frame (Alternating Left/Right) */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`lg:col-span-7 group relative min-h-[240px] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 sm:p-7 text-left shadow-xs transition-all duration-300 hover:border-[var(--accent)]/60 hover:shadow-md cursor-pointer flex flex-col justify-between gap-4 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        {project.category === "AI & Automation" ? (
                          <Bot className="w-4 h-4" aria-hidden="true" />
                        ) : project.category === "UI/UX" ? (
                          <Sparkles className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                      <span className="text-xs font-mono text-[var(--fg-muted)] tabular-nums">
                        0{idx + 1} · {t.categories[project.category]}
                      </span>
                    </div>

                    <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-[11px] font-mono font-semibold text-[var(--accent)]">
                      {project.metric}
                    </span>
                  </div>

                  <div className="my-auto py-4 space-y-2.5 transition-transform duration-300 group-hover:scale-[1.015]">
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/80 p-4 space-y-2">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                        {project.category === "AI & Automation"
                          ? "Architecture · Trigger → LLM → Action"
                          : project.category === "UI/UX"
                          ? "System · Tokens · Responsive Craft"
                          : "Architecture · Edge SSR · Type-Safe API"}
                      </div>
                      <p className="text-sm font-medium text-[var(--fg)] leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-[var(--fg-muted)]">
                    <span>Click to inspect full case study</span>
                    <span className="inline-flex items-center gap-1 text-[var(--accent)] font-semibold">
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open Gallery</span>
                    </span>
                  </div>
                </button>

                {/* 5-Col Editorial Case Study Copy */}
                <div
                  className={`lg:col-span-5 space-y-4 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono text-[var(--fg-subtle)] tabular-nums">
                      <span>{project.year}</span>
                      <span>·</span>
                      <span>{t.categories[project.category]}</span>
                    </div>
                    <h3
                      onClick={() => onSelectProject(project)}
                      className="text-2xl sm:text-[26px] font-bold tracking-tight text-[var(--fg)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                      style={{ fontFamily: "var(--font-editorial-serif)" }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--fg-muted)] list-disc list-inside">
                    {project.highlights.slice(0, 3).map((hl) => (
                      <li key={hl}>{hl}</li>
                    ))}
                  </ul>

                  <p className="text-xs font-mono text-[var(--fg-subtle)]">
                    Built with {project.stack.join(", ")}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.caseStudy}</span>
                    </button>
                    {project.liveUrl && project.liveUrl !== project.githubUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
                      >
                        <span>{t.live}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Source</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
