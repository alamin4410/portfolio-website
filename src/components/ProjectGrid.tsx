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
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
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

        <div className="group/list grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="gsap-project-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-xs transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:border-[#2563eb]/50 hover:shadow-[0_14px_34px_rgba(37,99,235,0.09)] md:group-hover/list:opacity-65 md:hover:!opacity-100"
            >
              {/* Visual Bento Preview Header */}
              <div className="relative h-28 w-full overflow-hidden border-b border-[var(--border)] bg-gradient-to-br from-[#f4f8ff] via-[#ebf2ff] to-[#e0ebff] px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3 z-10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/95 border border-white shadow-xs text-[#2563eb]">
                    {project.category === "AI & Automation" ? (
                      <Bot className="w-5 h-5" aria-hidden="true" />
                    ) : project.category === "UI/UX" ? (
                      <Sparkles className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <LayoutGrid className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                      <span>0{idx + 1}</span>
                      <span>·</span>
                      <span>{project.year}</span>
                      <span>·</span>
                      <span>{t.categories[project.category]}</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-700 mt-0.5">
                      {project.category === "AI & Automation"
                        ? "Trigger → LLM → Action"
                        : project.category === "UI/UX"
                        ? "Tokens · Motion · A11y"
                        : "Edge SSR · Type-Safe API"}
                    </div>
                  </div>
                </div>

                <span className="z-10 shrink-0 rounded-full bg-white/95 border border-blue-200/70 px-3 py-1 text-[11px] font-mono font-semibold text-[#2563eb] shadow-xs">
                  {project.metric}
                </span>

                {/* Decorative Mini UI Wireframe Dots */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-[#2563eb]/10 blur-xl"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3.5">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                    {project.tagline}
                  </p>

                  <div className="rounded-2xl bg-[var(--bg-subtle)]/65 p-3.5 text-xs space-y-1.5 border border-[var(--border)]">
                    <div className="line-clamp-2">
                      <span className="font-semibold text-[var(--fg)]">{t.problemLabel} </span>
                      <span className="text-[var(--fg-muted)]">{project.problem}</span>
                    </div>
                    <div className="line-clamp-2">
                      <span className="font-semibold text-[var(--accent)]">{t.impactLabel} </span>
                      <span className="text-[var(--fg-muted)]">{project.impact}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-mono text-[var(--fg-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-mono text-[var(--fg-subtle)]">
                        +{project.stack.length - 3}
                      </span>
                    )}
                  </div>

                  <div
                    className="flex items-center gap-3 text-xs font-medium"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.caseStudy}</span>
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1 text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="inline-flex items-center gap-0.5 text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    >
                      <span>{t.live}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
