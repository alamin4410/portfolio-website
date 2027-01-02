"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Check,
  Copy,
  Send,
  CheckCircle2,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";
import { SocialBar } from "./SocialBar";
import { Magnetic } from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const { lang } = useTheme();
  const t = uiCopy[lang].contact;
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".gsap-contact-col", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 84%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedType = t.types[selectedIdx] || t.types[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType: selectedType,
          name,
          email,
          message,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Could not submit inquiry");
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-14 sm:py-20 border-t border-[var(--border)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="gsap-contact-col lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              {t.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
              {t.heading}
            </h2>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 shadow-xs space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
              {t.directEmail}
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <a
                href={`mailto:${portfolioData.profile.email}`}
                className="text-sm sm:text-base font-semibold text-[var(--fg)] hover:text-[var(--accent)] transition-colors break-all"
              >
                {portfolioData.profile.email}
              </a>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.copy}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <a
            href={portfolioData.profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 shadow-xs transition-colors hover:border-emerald-500/60 group"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-semibold text-[var(--fg)] group-hover:text-emerald-500 transition-colors">
                  {t.whatsappTitle}
                </div>
                <div className="text-xs font-mono text-[var(--fg-muted)]">
                  {portfolioData.profile.whatsappDisplay}
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[var(--fg-subtle)] group-hover:text-emerald-500" />
          </a>

          <div className="space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
              {t.connectElsewhere}
            </div>
            <SocialBar showLabels />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 shadow-xs">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[var(--accent)] mx-auto" />
                <h3 className="text-xl font-bold text-[var(--fg)]">
                  {t.savedTitle}
                </h3>
                <p className="text-sm text-[var(--fg-muted)] max-w-md mx-auto">
                  {t.savedDesc} <span className="font-medium text-[var(--fg)]">{email}</span>
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
                >
                  {t.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                    {t.projectType}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {t.types.map((type, idx) => (
                      <button
                        type="button"
                        key={type}
                        aria-pressed={selectedIdx === idx}
                        onClick={() => setSelectedIdx(idx)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                          selectedIdx === idx
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--fg-muted)]"
                    >
                      {t.yourName}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--fg-muted)]"
                    >
                      {t.emailAddress}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@company.com"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--fg-muted)]"
                  >
                    {t.projectDetails}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.placeholderDetails}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs text-rose-500 font-medium">{errorMsg}</p>
                )}

                <Magnetic>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition-transform hover:scale-[1.02] disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? t.sending : t.sendInquiry}</span>
                  </button>
                </Magnetic>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
