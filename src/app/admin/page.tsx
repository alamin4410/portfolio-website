"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, LogOut, Plus, Shield, Trash2 } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface InquiryRow {
  id: string;
  project_type: string;
  name: string;
  email: string;
  message: string;
  status: string;
  created_at: string;
}

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);

  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [category, setCategory] = useState<"Web Apps" | "AI & Automation" | "UI/UX">("Web Apps");
  const [metric, setMetric] = useState("");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [impact, setImpact] = useState("");
  const [stackStr, setStackStr] = useState("Next.js, TypeScript, Tailwind CSS");
  const [liveUrl, setLiveUrl] = useState("https://example.com");
  const [githubUrl, setGithubUrl] = useState("https://github.com/alamin4410");
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    const [projRes, inqRes] = await Promise.all([
      fetch("/api/projects"),
      fetch("/api/contact"),
    ]);
    if (projRes.ok) {
      const pData = await projRes.json();
      setProjects(pData.projects || []);
    }
    if (inqRes.ok) {
      const iData = await inqRes.json();
      setInquiries(iData.inquiries || []);
    }
  };

  useEffect(() => {
    fetch("/api/admin/login")
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        setAuthChecked(true);
        if (d.authenticated) loadData();
      })
      .catch(() => setAuthChecked(true));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setPassword("");
      loadData();
    } else {
      setLoginError("Invalid password. Check ADMIN_PASSWORD in .env");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !tagline.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          tagline,
          category,
          year: String(new Date().getFullYear()),
          metric: metric || "Production",
          problem: problem || "Client needed a fast, modern solution.",
          solution: solution || "Built with clean architecture and responsive UI.",
          impact: impact || "Delivered on time with measurable UX gains.",
          highlights: ["Clean TypeScript architecture", "Responsive mobile & desktop UI"],
          stack: stackStr.split(",").map((s) => s.trim()).filter(Boolean),
          liveUrl,
          githubUrl,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects || []);
        setTitle("");
        setTagline("");
        setMetric("");
        setProblem("");
        setSolution("");
        setImpact("");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const data = await res.json();
      setProjects(data.projects || []);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm font-mono text-[var(--fg-muted)]">
        Checking session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-5 shadow-xl">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[var(--accent)]" />
            <h1 className="text-lg font-bold text-[var(--fg)]">Admin Dashboard</h1>
          </div>
          <p className="text-xs text-[var(--fg-muted)]">
            Enter your <code className="font-mono text-[var(--accent)]">ADMIN_PASSWORD</code> to manage projects and view client inquiries.
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
            />
            {loginError && <p className="text-xs text-rose-500">{loginError}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-[var(--accent)] py-2.5 text-sm font-semibold text-[var(--accent-fg)] cursor-pointer"
            >
              Sign In
            </button>
          </form>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--fg-muted)] hover:text-[var(--accent)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div className="space-y-1">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent)] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Live Portfolio</span>
          </Link>
          <h1 className="text-2xl font-bold text-[var(--fg)]">Portfolio Admin CMS</h1>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Add Project Form */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-4">
        <h2 className="text-base font-bold text-[var(--fg)] flex items-center gap-2">
          <Plus className="w-4 h-4 text-[var(--accent)]" />
          <span>Add New Project</span>
        </h2>

        <form onSubmit={handleCreateProject} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <input
            type="text"
            required
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-[var(--fg)]"
          />
          <input
            type="text"
            required
            placeholder="Short Tagline"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-[var(--fg)]"
          />
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as "Web Apps" | "AI & Automation" | "UI/UX")
            }
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-[var(--fg)]"
          >
            <option value="Web Apps">Web Apps</option>
            <option value="AI & Automation">AI & Automation</option>
            <option value="UI/UX">UI/UX</option>
          </select>
          <input
            type="text"
            placeholder="Impact Metric (e.g. +40% Speed)"
            value={metric}
            onChange={(e) => setMetric(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-[var(--fg)]"
          />
          <input
            type="text"
            placeholder="Problem solved"
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-[var(--fg)]"
          />
          <input
            type="text"
            placeholder="Impact summary"
            value={impact}
            onChange={(e) => setImpact(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-[var(--fg)]"
          />
          <input
            type="text"
            placeholder="Tech Stack (comma separated)"
            value={stackStr}
            onChange={(e) => setStackStr(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-[var(--fg)]"
          />
          <input
            type="url"
            placeholder="Live URL"
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-[var(--fg)]"
          />
          <input
            type="url"
            placeholder="GitHub URL"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            className="sm:col-span-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-[var(--fg)]"
          />
          <button
            type="submit"
            disabled={saving}
            className="sm:col-span-2 rounded-full bg-[var(--accent)] py-2.5 text-sm font-semibold text-[var(--accent-fg)] cursor-pointer disabled:opacity-60"
          >
            {saving ? "Saving..." : "Publish Project to Portfolio"}
          </button>
        </form>
      </section>

      {/* Existing Projects */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[var(--fg)]">
          Published Projects ({projects.length})
        </h2>
        <div className="space-y-2.5">
          {projects.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3"
            >
              <div>
                <div className="text-sm font-semibold text-[var(--fg)]">{p.title}</div>
                <div className="text-xs font-mono text-[var(--fg-muted)]">
                  {p.category} · {p.metric}
                </div>
              </div>
              <button
                onClick={() => handleDeleteProject(p.id)}
                aria-label={`Delete ${p.title}`}
                className="rounded-full p-2 text-[var(--fg-muted)] hover:text-rose-500 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Client Inquiries */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[var(--fg)]">
          Client Inquiries ({inquiries.length})
        </h2>
        {inquiries.length === 0 ? (
          <p className="text-xs text-[var(--fg-muted)]">
            No inquiries yet. Submissions from the Contact form appear here.
          </p>
        ) : (
          <div className="space-y-3">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[var(--accent)]">{inq.project_type}</span>
                  <span className="text-[var(--fg-subtle)]">{inq.created_at}</span>
                </div>
                <div className="text-sm font-semibold text-[var(--fg)]">
                  {inq.name} ({inq.email})
                </div>
                <p className="text-xs text-[var(--fg-muted)]">{inq.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
