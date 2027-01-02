"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, GitFork, Star, Terminal } from "lucide-react";
import { portfolioData, type FallbackRepo } from "@/data/portfolio";
import { uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";

interface GitHubApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
}

export function GitHubPulse() {
  const { lang } = useTheme();
  const t = uiCopy[lang].github;
  const [repos, setRepos] = useState<FallbackRepo[]>(portfolioData.fallbackRepos);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://api.github.com/users/${portfolioData.profile.githubUsername}/repos?sort=updated&per_page=4`,
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("API limit"))))
      .then((data: GitHubApiRepo[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setRepos(
            data.map((r) => ({
              name: r.name,
              description: r.description || "Open-source engineering repository.",
              language: r.language || "TypeScript",
              stars: r.stargazers_count,
              forks: r.forks_count,
              url: r.html_url,
            }))
          );
          setIsLive(true);
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  const githubSocial = portfolioData.socials.find((s) => s.id === "github");

  return (
    <section className="py-12 border-t border-[var(--border)]">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.16 }}
        className="space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isLive ? t.live : t.highlighted}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--fg)]">
              {t.heading}
            </h2>
          </div>

          {githubSocial && (
            <a
              href={githubSocial.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
            >
              <span>{t.viewProfile}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 shadow-xs transition-colors hover:border-[var(--accent)]/60 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors truncate">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[var(--fg-subtle)] group-hover:text-[var(--accent)]" />
                </div>
                <p className="text-xs text-[var(--fg-muted)] line-clamp-2 leading-relaxed">
                  {repo.description}
                </p>
              </div>

              <div className="flex items-center gap-4 text-[11px] font-mono text-[var(--fg-subtle)]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor:
                        repo.language === "TypeScript"
                          ? "#3178c6"
                          : repo.language === "HTML"
                          ? "#e34c26"
                          : repo.language === "JavaScript"
                          ? "#eab308"
                          : "#2563eb",
                    }}
                  />
                  {repo.language}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3 h-3" aria-hidden="true" />
                  {repo.stars.toLocaleString()}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="w-3 h-3" aria-hidden="true" />
                  {repo.forks.toLocaleString()}
                </span>
              </div>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
