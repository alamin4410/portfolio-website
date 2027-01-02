"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Search, Terminal } from "lucide-react";
import { portfolioData, type FallbackRepo } from "@/data/portfolio";
import { uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";

interface GitHubApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  updated_at: string;
}

const FALLBACK_TOPIC_MAP = new Map(
  portfolioData.fallbackRepos.map((r) => [r.name, r.topics || []])
);

interface RepoRow extends FallbackRepo {
  homepage?: string | null;
  updatedYear?: string;
}

function getLangDotColor(language: string): string {
  switch (language) {
    case "TypeScript":
      return "#3178c6";
    case "JavaScript":
      return "#eab308";
    case "HTML":
      return "#e34c26";
    case "Python":
      return "#0b6e4f";
    default:
      return "#b85635";
  }
}

export function GitHubPulse() {
  const { lang } = useTheme();
  const t = uiCopy[lang].github;
  const [repos, setRepos] = useState<RepoRow[]>(portfolioData.fallbackRepos);
  const [isLive, setIsLive] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedLang, setSelectedLang] = useState("All");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://api.github.com/users/${portfolioData.profile.githubUsername}/repos?sort=updated&per_page=20`,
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
              topics:
                r.topics && r.topics.length > 0
                  ? r.topics.slice(0, 5)
                  : FALLBACK_TOPIC_MAP.get(r.name) || [r.language || "TypeScript"],
              stars: r.stargazers_count,
              forks: r.forks_count,
              url: r.html_url,
              homepage: r.homepage,
              updatedYear: r.updated_at ? String(new Date(r.updated_at).getFullYear()) : "2026",
            }))
          );
          setIsLive(true);
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  const githubSocial = portfolioData.socials.find((s) => s.id === "github");

  const languages = [
    "All",
    ...Array.from(new Set(repos.map((r) => r.language).filter(Boolean))),
  ];

  const filtered = repos.filter((r) => {
    const matchesLang = selectedLang === "All" || r.language === selectedLang;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q);
    return matchesLang && matchesQuery;
  });

  const visibleRepos = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="open-source" className="py-14 sm:py-20 border-t border-[var(--border)]">
      <div className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isLive ? t.live : t.highlighted}</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]"
              style={{ fontFamily: "var(--font-editorial-serif)" }}
            >
              GitHub repositories
            </h2>
            <p className="text-xs font-mono text-[var(--fg-muted)] tabular-nums">
              {repos.length} public repositories, most recently updated first
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-[var(--fg-subtle)] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search repositories..."
                aria-label="Search repositories"
                className="w-full sm:w-56 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] pl-8 pr-3.5 py-1.5 text-xs text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
              />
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
        </div>

        {/* Language Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter repositories by language">
          {languages.map((langOpt) => {
            const active = selectedLang === langOpt;
            return (
              <button
                key={langOpt}
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedLang(langOpt)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--fg)] text-[var(--bg)]"
                    : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {langOpt}
              </button>
            );
          })}
        </div>

        {/* 12-Column Hairline-Divided Repository Rows */}
        <div className="border-y border-[var(--border-strong)] divide-y divide-[var(--border)]">
          {visibleRepos.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-[var(--fg-muted)]">
              No repositories match your filter.
            </div>
          ) : (
            visibleRepos.map((repo) => (
              <div
                key={repo.name}
                className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 py-4 px-2 -mx-2 rounded-lg transition-colors hover:bg-[var(--bg-elevated)]/70 items-center"
              >
                <div className="lg:col-span-4 flex items-center gap-2 min-w-0">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm font-semibold text-[var(--fg)] hover:text-[var(--accent)] transition-colors truncate"
                  >
                    {repo.name}
                  </a>
                </div>

                <div className="lg:col-span-5 space-y-1.5 min-w-0">
                  <p className="text-xs sm:text-sm text-[var(--fg-muted)] truncate">
                    {repo.description}
                  </p>
                  {repo.topics && repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {repo.topics.slice(0, 5).map((topic) => (
                        <span
                          key={topic}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[10px] font-mono text-[var(--fg-muted)]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-4 text-xs font-mono text-[var(--fg-subtle)] tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: getLangDotColor(repo.language) }}
                    />
                    {repo.language}
                  </span>
                  {repo.updatedYear && <span>{repo.updatedYear}</span>}
                  <div className="flex items-center gap-2">
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${repo.name} live site`}
                        className="text-[var(--accent)] hover:underline"
                      >
                        Live
                      </a>
                    )}
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${repo.name} on GitHub`}
                      className="text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {filtered.length > 6 && (
          <div>
            <button
              onClick={() => setShowAll((v) => !v)}
              className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              {showAll
                ? "Show fewer repositories"
                : `Show all ${filtered.length} repositories`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
