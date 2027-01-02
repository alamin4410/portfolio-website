"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ServiceItem {
  title: string;
  outcome: string;
  evidence: string;
  href: string;
}

const SERVICES: ServiceItem[] = [
  {
    title: "AI Workflow Automation",
    outcome:
      "End-to-end pipelines connecting webhooks, LLMs, CRM databases, and instant Telegram or WhatsApp alerts with retry guardrails and human-in-the-loop approvals.",
    evidence: "Seen in: Al-Amin Studio Live Sandbox",
    href: "#automation",
  },
  {
    title: "Custom E-Commerce & Admin CMS",
    outcome:
      "High-speed storefronts with 100% admin-controlled product catalogs, inventory sync, order management, and mobile-first checkout flows.",
    evidence: "Seen in: Shuddho Bazar & Artisan Coffee & Bakery",
    href: "#projects",
  },
  {
    title: "AI Agents & Lead Triage",
    outcome:
      "Custom conversational assistants and lead-scoring agents that qualify client inquiries, summarize requirements, and route priority tasks automatically.",
    evidence: "Seen in: Al-Amin Studio & Automation Blueprints",
    href: "#automation",
  },
  {
    title: "Edge-Native Web Apps (Workers + D1)",
    outcome:
      "Zero-cold-start full-stack applications built on Next.js, TypeScript, Cloudflare Workers, D1 SQL, and Workers KV for sub-second global performance.",
    evidence: "Seen in: Shuddho Bazar & Bangladesh Organic Store",
    href: "#projects",
  },
  {
    title: "UI/UX Craft & Motion Choreography",
    outcome:
      "Accessible, responsive interfaces pairing editorial typography, Three.js 3D WebGL depth, and GSAP ScrollTrigger motion that feels effortless on every screen.",
    evidence: "Seen in: Three.js WebGL Hero & GSAP ScrollTrigger",
    href: "#about",
  },
];

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".gsap-service-row", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "power2.out",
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

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-14 sm:py-20 border-t border-[var(--border)]"
    >
      <div className="space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-5 space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              Capabilities
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]"
              style={{ fontFamily: "var(--font-editorial-serif)" }}
            >
              What I can build for you
            </h2>
          </div>
          <p className="lg:col-span-7 text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed max-w-2xl">
            Every engagement focuses on measurable business outcomes—pairing clean engineering with real-world proof across live production projects.
          </p>
        </div>

        <dl className="border-y border-[var(--border-strong)] divide-y divide-[var(--border)]">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="gsap-service-row grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 py-6 transition-colors hover:bg-[var(--bg-elevated)]/60 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-xl"
            >
              <dt
                className="lg:col-span-5 text-xl font-bold text-[var(--fg)]"
                style={{ fontFamily: "var(--font-editorial-serif)" }}
              >
                {service.title}
              </dt>
              <dd className="lg:col-span-7 space-y-2">
                <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--fg-muted)]">
                  {service.outcome}
                </p>
                <a
                  href={service.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById(service.href.slice(1))
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[var(--accent)] hover:underline"
                >
                  <span>{service.evidence}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
