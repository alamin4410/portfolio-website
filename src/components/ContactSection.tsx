"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Check,
  Copy,
  Send,
  CheckCircle2,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SocialBar } from "./SocialBar";
import { Magnetic } from "./Magnetic";

const PROJECT_TYPES = [
  "Web App / SaaS",
  "Portfolio / Landing",
  "AI & Automation",
  "UI/UX Redesign",
];

export function ContactSection() {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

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
    <section id="contact" className="py-14 sm:py-20 border-t border-[var(--border)]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              Let&apos;s Work Together
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
              Have a project in mind?
            </h2>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
              Tell me a bit about what you&apos;re building. Inquiries are saved directly to my dashboard and I typically reply within a few hours.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
              Direct Email
            </div>
            <div className="flex items-center justify-between gap-3">
              <a
                href={`mailto:${portfolioData.profile.email}`}
                className="text-base font-semibold text-[var(--fg)] hover:text-[var(--accent)] transition-colors truncate"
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
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <a
            href={portfolioData.profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-emerald-500/60 group"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-semibold text-[var(--fg)] group-hover:text-emerald-500 transition-colors">
                  Chat on WhatsApp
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
              Connect Elsewhere
            </div>
            <SocialBar showLabels />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[var(--accent)] mx-auto" />
                <h3 className="text-xl font-bold text-[var(--fg)]">
                  Inquiry Saved!
                </h3>
                <p className="text-sm text-[var(--fg-muted)] max-w-md mx-auto">
                  Thanks, <span className="font-medium text-[var(--fg)]">{name}</span>. Your{" "}
                  <span className="font-medium text-[var(--accent)]">{selectedType}</span>{" "}
                  inquiry has been recorded. I&apos;ll get back to you at{" "}
                  <span className="font-medium text-[var(--fg)]">{email}</span> soon.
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
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                    Project Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                          selectedType === type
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
                      Your Name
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
                      Email Address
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
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, timeline, or links..."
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
                    <span>{submitting ? "Sending..." : "Send Inquiry"}</span>
                  </button>
                </Magnetic>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
