"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Copy,
  ExternalLink,
  FolderKanban,
  Languages,
  Mail,
  Moon,
  Palette,
  Search,
  Shield,
  Sun,
  User,
  Briefcase,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { ACCENT_OPTIONS, useTheme } from "./ThemeProvider";
import { bnProjectOverrides, uiCopy } from "@/data/translations";

export function CommandPalette({
  open,
  onOpenChange,
  projects,
  onSelectProject,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}) {
  const { theme, toggleTheme, setAccent, lang, toggleLang } = useTheme();
  const [copiedNotice, setCopiedNotice] = useState(false);
  const router = useRouter();

  const t = uiCopy[lang].cmd;
  const navT = uiCopy[lang].nav;

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const jumpTo = (id: string) => {
    onOpenChange(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopiedNotice(true);
      setTimeout(() => {
        setCopiedNotice(false);
        onOpenChange(false);
      }, 900);
    } catch {
      onOpenChange(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/55 backdrop-blur-xs"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Portfolio command menu">
          <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
            <Search className="w-4 h-4 text-[var(--fg-subtle)]" aria-hidden="true" />
            <Command.Input
              autoFocus
              placeholder={t.placeholder}
              className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none"
            />
            <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] font-mono text-[var(--fg-subtle)]">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2 text-sm">
            <Command.Empty className="py-8 text-center text-xs text-[var(--fg-subtle)]">
              {t.empty}
            </Command.Empty>

            <Command.Group
              heading={t.nav}
              className="px-2 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--fg-subtle)]"
            >
              <Command.Item
                onSelect={() => jumpTo("about")}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--fg)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>{navT.about}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => jumpTo("projects")}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--fg)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] cursor-pointer"
              >
                <FolderKanban className="w-4 h-4" />
                <span>{navT.projects}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => jumpTo("experience")}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--fg)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] cursor-pointer"
              >
                <Briefcase className="w-4 h-4" />
                <span>{navT.experience}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => jumpTo("contact")}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--fg)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>{navT.contact}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  onOpenChange(false);
                  router.push("/admin");
                }}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--fg)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] cursor-pointer"
              >
                <Shield className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading={t.cases}
              className="px-2 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--fg-subtle)]"
            >
              {projects.map((p) => {
                const title =
                  lang === "bn" && bnProjectOverrides[p.id]
                    ? bnProjectOverrides[p.id].title
                    : p.title;
                return (
                  <Command.Item
                    key={p.id}
                    onSelect={() => {
                      onOpenChange(false);
                      onSelectProject(p);
                    }}
                    className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[var(--fg)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] cursor-pointer"
                  >
                    <span className="truncate">{title}</span>
                    <span className="text-[11px] font-mono text-[var(--fg-subtle)]">
                      {p.category}
                    </span>
                  </Command.Item>
                );
              })}
            </Command.Group>

            <Command.Group
              heading={t.socials}
              className="px-2 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--fg-subtle)]"
            >
              <Command.Item
                onSelect={copyEmail}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--fg)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>
                  {copiedNotice
                    ? "Copied to clipboard!"
                    : `Copy Email (${portfolioData.profile.email})`}
                </span>
              </Command.Item>

              {portfolioData.socials.map((s) => (
                <Command.Item
                  key={s.id}
                  onSelect={() => {
                    window.open(s.url, "_blank", "noopener,noreferrer");
                    onOpenChange(false);
                  }}
                  className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[var(--fg)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <ExternalLink className="w-4 h-4" />
                    <span>{s.label}</span>
                  </span>
                  <span className="text-[11px] font-mono text-[var(--fg-subtle)]">
                    {s.handle}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading={t.appearance}
              className="px-2 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--fg-subtle)]"
            >
              <Command.Item
                onSelect={() => {
                  toggleLang();
                  onOpenChange(false);
                }}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--fg)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] cursor-pointer"
              >
                <Languages className="w-4 h-4" />
                <span>{t.switchLang}</span>
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  toggleTheme();
                  onOpenChange(false);
                }}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--fg)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
                <span>Switch to {theme === "dark" ? "Light" : "Dark"} Mode</span>
              </Command.Item>

              {ACCENT_OPTIONS.map((opt) => (
                <Command.Item
                  key={opt.id}
                  onSelect={() => {
                    setAccent(opt.id);
                    onOpenChange(false);
                  }}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--fg)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] cursor-pointer"
                >
                  <Palette className="w-4 h-4" />
                  <span>Accent: {opt.label}</span>
                  <span
                    className="ml-auto h-3 w-3 rounded-full"
                    style={{ backgroundColor: opt.swatch }}
                  />
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
