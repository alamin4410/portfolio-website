"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Activity,
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Webhook,
  Zap,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";

gsap.registerPlugin(ScrollTrigger);

interface WorkflowNode {
  id: string;
  labelEn: string;
  labelBn: string;
  subEn: string;
  subBn: string;
  latencyMs: number;
  logEn: string;
  logBn: string;
  icon: "webhook" | "bot" | "db" | "send";
}

interface WorkflowBlueprint {
  id: string;
  titleEn: string;
  titleBn: string;
  beforeEn: string;
  beforeBn: string;
  afterEn: string;
  afterBn: string;
  roiEn: string;
  roiBn: string;
  guardrailsEn: string[];
  guardrailsBn: string[];
  nodes: WorkflowNode[];
}

const BLUEPRINTS: WorkflowBlueprint[] = [
  {
    id: "lead-crm",
    titleEn: "AI Lead Qualification & CRM",
    titleBn: "এআই লিড কোয়ালিফিকেশন ও সিআরএম",
    beforeEn: "45m manual triage",
    beforeBn: "৪৫ মি. ম্যানুয়াল কাজ",
    afterEn: "1.2s automated",
    afterBn: "১.২ সে. অটোমেটেড",
    roiEn: "98% faster response",
    roiBn: "৯৮% দ্রুত রেসপন্স",
    guardrailsEn: ["Zod Schema Check", "3x Exponential Retry", "HITL Approval"],
    guardrailsBn: ["স্কিমা ভ্যালিডেশন", "৩x রিট্রাই লজিক", "হিউম্যান অ্যাপ্রুভাল"],
    nodes: [
      {
        id: "n1",
        labelEn: "Webhook Trigger",
        labelBn: "ওয়েবহুক ট্রিগার",
        subEn: "Inbound Form / API",
        subBn: "ইনবাউন্ড ফর্ম / এপিআই",
        latencyMs: 95,
        logEn: "Payload verified (HMAC-SHA256) · Lead #4821 captured",
        logBn: "পেলোড ভেরিফাইড · লিড #4821 রিসিভ হয়েছে",
        icon: "webhook",
      },
      {
        id: "n2",
        labelEn: "AI Lead Scorer",
        labelBn: "এআই লিড স্কোরার",
        subEn: "Intent & Budget LLM",
        subBn: "ইন্টেন্ট ও বাজেট এনালাইসিস",
        latencyMs: 420,
        logEn: "Score: 92/100 (High-Intent Enterprise) · Tag: Priority-A",
        logBn: "স্কোর: ৯২/১০০ (হাই-ইন্টেন্ট ক্লায়েন্ট) · প্রায়োরিটি-A",
        icon: "bot",
      },
      {
        id: "n3",
        labelEn: "D1 CRM Sync",
        labelBn: "ডি১ সিআরএম সিঙ্ক",
        subEn: "Upsert & Deduplicate",
        subBn: "ডেটাবেজ আপসার্ট ও ডুপ্লিকেট চেক",
        latencyMs: 140,
        logEn: "Upserted to Cloudflare D1 `leads` table · Zero duplicates",
        logBn: "Cloudflare D1 `leads` টেবিলে সেভ হয়েছে",
        icon: "db",
      },
      {
        id: "n4",
        labelEn: "Instant Dispatch",
        labelBn: "ইনস্ট্যান্ট অ্যালার্ট",
        subEn: "Telegram + WhatsApp",
        subBn: "টেলিগ্রাম + হোয়াটসঅ্যাপ",
        latencyMs: 210,
        logEn: "Dispatched briefing card to founder Telegram & client WhatsApp",
        logBn: "টেলিগ্রাম ও হোয়াটসঅ্যাপে ইনস্ট্যান্ট অ্যালার্ট পাঠানো হয়েছে",
        icon: "send",
      },
    ],
  },
  {
    id: "ecom-order",
    titleEn: "Order & WhatsApp Dispatch",
    titleBn: "অর্ডার ও হোয়াটসঅ্যাপ ডিসপ্যাচ",
    beforeEn: "18m per order",
    beforeBn: "প্রতি অর্ডারে ১৮ মি.",
    afterEn: "0.8s instant sync",
    afterBn: "০.৮ সে. ইনস্ট্যান্ট সিঙ্ক",
    roiEn: "Zero missed orders",
    roiBn: "০% মিসড অর্ডার",
    guardrailsEn: ["Idempotency Key", "Dead-Letter Queue", "24h Meta Policy"],
    guardrailsBn: ["আইডেমপোটেন্সি কী", "ডেড-লেটার কিউ", "২৪ঘণ্টা পলিসি গার্ড"],
    nodes: [
      {
        id: "o1",
        labelEn: "Payment Webhook",
        labelBn: "পেমেন্ট ওয়েবহুক",
        subEn: "Stripe / SSLCommerz",
        subBn: "স্ট্রাইপ / এসএসএলকমার্জ",
        latencyMs: 85,
        logEn: "Payment confirmed ($240) · Idempotency key locked",
        logBn: "পেমেন্ট কনফার্মড · আইডেমপোটেন্সি কী লকড",
        icon: "webhook",
      },
      {
        id: "o2",
        labelEn: "Fraud & Stock AI",
        labelBn: "ফ্রড ও স্টক চেক",
        subEn: "Risk & SKU Guard",
        subBn: "রিস্ক ও ইনভেন্টরি চেক",
        latencyMs: 260,
        logEn: "Risk score 0.04 (Safe) · Reserved 2x SKU units",
        logBn: "রিস্ক স্কোর ০.০৪ (নিরাপদ) · স্টক রিজার্ভড",
        icon: "bot",
      },
      {
        id: "o3",
        labelEn: "Invoice & Ledger",
        labelBn: "ইনভয়েস ও লেজার",
        subEn: "PDF + DB Commit",
        subBn: "পিডিএফ + ডেটাবেজ",
        latencyMs: 190,
        logEn: "Generated PDF receipt INV-9042 & committed to D1",
        logBn: "ইনভয়েস INV-9042 তৈরি ও ডেটাবেজে সেভ হয়েছে",
        icon: "db",
      },
      {
        id: "o4",
        labelEn: "WhatsApp Receipt",
        labelBn: "হোয়াটসঅ্যাপ রসিদ",
        subEn: "Template + Tracking",
        subBn: "টেমপ্লেট + ট্র্যাকিং",
        latencyMs: 230,
        logEn: "Delivered order confirmation + tracking link via WhatsApp API",
        logBn: "হোয়াটসঅ্যাপে অর্ডার কনফার্মেশন ও ট্র্যাকিং পাঠানো হয়েছে",
        icon: "send",
      },
    ],
  },
  {
    id: "content-sync",
    titleEn: "Multi-Channel AI Publisher",
    titleBn: "মাল্টি-চ্যানেল এআই পাবলিশার",
    beforeEn: "3.5h daily posting",
    beforeBn: "দৈনিক ৩.৫ ঘণ্টা",
    afterEn: "4.5s pipeline",
    afterBn: "৪.৫ সে. পাইপলাইন",
    roiEn: "10x content velocity",
    roiBn: "১০x কন্টেন্ট স্পিড",
    guardrailsEn: ["Brand Voice Lock", "Rate-Limit Pacing", "Draft Review Gate"],
    guardrailsBn: ["ব্র্যান্ড টোন লক", "রেট-লিমিট পেসিং", "ড্রাফট রিভিউ গেট"],
    nodes: [
      {
        id: "c1",
        labelEn: "Trend Listener",
        labelBn: "ট্রেন্ড লিসেনার",
        subEn: "RSS + GitHub Events",
        subBn: "আরএসএস + গিটহাব",
        latencyMs: 110,
        logEn: "Detected release v2.4.0 · Extracted changelog highlights",
        logBn: "নতুন রিলিজ ডিটেক্টেড · চেঞ্জলগ এক্সট্র্যাক্ট হয়েছে",
        icon: "webhook",
      },
      {
        id: "c2",
        labelEn: "Hook & Tone AI",
        labelBn: "হুক ও টোন এআই",
        subEn: "Anti-Slop Rewriter",
        subBn: "ন্যাচারাল রাইটিং ইঞ্জিন",
        latencyMs: 490,
        logEn: "Crafted LinkedIn hook + concise X thread (Burstiness CV 0.58)",
        logBn: "লিঙ্কডইন ও এক্স-এর জন্য ন্যাচারাল পোস্ট তৈরি হয়েছে",
        icon: "bot",
      },
      {
        id: "c3",
        labelEn: "Queue & Schedule",
        labelBn: "কিউ ও শিডিউল",
        subEn: "Deduplication Store",
        subBn: "ডুপ্লিকেট চেক ও স্টোর",
        latencyMs: 120,
        logEn: "Queued optimal time-slot · Deduplication hash stored",
        logBn: "অপ্টিমাল টাইম স্লটে শিডিউল করা হয়েছে",
        icon: "db",
      },
      {
        id: "c4",
        labelEn: "Omnichannel Sync",
        labelBn: "অমনিচ্যানেল সিঙ্ক",
        subEn: "LinkedIn · X · FB",
        subBn: "লিঙ্কডইন · এক্স · এফবি",
        latencyMs: 280,
        logEn: "Published across 3 channels with UTM tracking enabled",
        logBn: "৩টি প্ল্যাটফর্মে সফলভাবে পাবলিশ সম্পন্ন হয়েছে",
        icon: "send",
      },
    ],
  },
];

function NodeIcon({ icon }: { icon: WorkflowNode["icon"] }) {
  switch (icon) {
    case "webhook":
      return <Webhook className="w-4 h-4" aria-hidden="true" />;
    case "bot":
      return <Bot className="w-4 h-4" aria-hidden="true" />;
    case "db":
      return <Database className="w-4 h-4" aria-hidden="true" />;
    case "send":
      return <Send className="w-4 h-4" aria-hidden="true" />;
  }
}

export function AutomationSandbox() {
  const { lang } = useTheme();
  const isBn = lang === "bn";
  const sectionRef = useRef<HTMLElement>(null);

  const [selectedId, setSelectedId] = useState<string>(BLUEPRINTS[0].id);
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const blueprint =
    BLUEPRINTS.find((b) => b.id === selectedId) || BLUEPRINTS[0];

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".gsap-sandbox-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const resetDemo = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsRunning(false);
    setActiveStep(-1);
    setCompletedSteps([]);
  };

  const selectBlueprint = (id: string) => {
    resetDemo();
    setSelectedId(id);
  };

  const runLiveDemo = () => {
    if (isRunning) return;
    resetDemo();
    setIsRunning(true);

    const stepThrough = (idx: number) => {
      if (idx >= blueprint.nodes.length) {
        setActiveStep(-1);
        setIsRunning(false);
        return;
      }
      setActiveStep(idx);
      timerRef.current = setTimeout(() => {
        setCompletedSteps((prev) => [...prev, idx]);
        stepThrough(idx + 1);
      }, 520);
    };

    stepThrough(0);
  };

  const totalLatency = completedSteps.reduce(
    (sum, idx) => sum + (blueprint.nodes[idx]?.latencyMs || 0),
    0
  );

  return (
    <section
      ref={sectionRef}
      id="automation"
      className="py-14 sm:py-20 border-t border-[var(--border)]"
    >
      <div className="space-y-8">
        <div className="gsap-sandbox-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              {isBn ? "লাইভ অটোমেশন স্যান্ডবক্স" : "INTERACTIVE WORKFLOW SANDBOX"}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
              {isBn
                ? "আমি যেভাবে এআই অটোমেশন সিস্টেম তৈরি করি"
                : "How I Engineer Production AI Workflows"}
            </h2>
            <p className="text-sm text-[var(--fg-muted)] max-w-2xl">
              {isBn
                ? "যেকোনো একটি অটোমেশন ব্লুপ্রিন্ট বেছে নিয়ে 'লাইভ ডেমো চালান' বাটনে ক্লিক করে নোড-বাই-নোড ডেটা ফ্লো ও গার্ডরেইল দেখুন।"
                : "Select a real-world blueprint below and click Run Live Demo to inspect node execution, latency, and production guardrails."}
            </p>
          </div>

          <div className="inline-flex flex-wrap xl:flex-nowrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-1">
            {BLUEPRINTS.map((bp) => {
              const active = bp.id === blueprint.id;
              return (
                <button
                  key={bp.id}
                  onClick={() => selectBlueprint(bp.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-[var(--bg-elevated)] text-[var(--accent)] shadow-xs border border-[var(--border)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {isBn ? bp.titleBn : bp.titleEn}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={blueprint.id}
          className="focus-blur-in gsap-sandbox-reveal rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-7 shadow-xs space-y-6"
        >
          {/* Top Bar: Run Controls & ROI Comparison */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={runLiveDemo}
                disabled={isRunning}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[var(--accent-fg)] shadow-xs transition-transform hover:scale-[1.02] disabled:opacity-60 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>
                  {isRunning
                    ? isBn
                      ? "রানিং হচ্ছে..."
                      : "Executing..."
                    : isBn
                    ? "লাইভ ডেমো চালান"
                    : "Run Live Demo"}
                </span>
              </button>

              {completedSteps.length > 0 && !isRunning && (
                <button
                  onClick={resetDemo}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isBn ? "রিসেট" : "Reset"}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 text-[var(--fg-muted)] line-through">
                {isBn ? blueprint.beforeBn : blueprint.beforeEn}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 font-semibold text-emerald-700">
                {isBn ? blueprint.afterBn : blueprint.afterEn}
              </span>
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono font-medium text-[var(--accent)]">
                {isBn ? blueprint.roiBn : blueprint.roiEn}
              </span>
            </div>
          </div>

          {/* 4-Node Visual Pipeline with Animated Connector Arrows */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
            {blueprint.nodes.map((node, idx) => {
              const isCurrent = activeStep === idx;
              const isDone = completedSteps.includes(idx);

              return (
                <div key={node.id} className="relative flex items-stretch">
                  <div
                    className={`w-full relative rounded-2xl border p-4 transition-all duration-300 ${
                      isCurrent
                        ? "border-[var(--accent)] bg-[var(--accent-soft)]/60 shadow-sm scale-[1.02]"
                        : isDone
                        ? "border-emerald-500/50 bg-emerald-500/5"
                        : "border-[var(--border)] bg-[var(--bg)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border ${
                          isCurrent
                            ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                            : isDone
                            ? "border-emerald-500/40 bg-emerald-500 text-white"
                            : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)]"
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <NodeIcon icon={node.icon} />
                        )}
                      </div>

                      <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                        {isDone
                          ? `${node.latencyMs}ms`
                          : isCurrent
                          ? "running..."
                          : `0${idx + 1}`}
                      </span>
                    </div>

                    <div className="text-sm font-semibold text-[var(--fg)]">
                      {isBn ? node.labelBn : node.labelEn}
                    </div>
                    <div className="text-xs text-[var(--fg-muted)] mt-0.5">
                      {isBn ? node.subBn : node.subEn}
                    </div>
                  </div>

                  {/* Animated Connector Arrow between nodes on Desktop */}
                  {idx < blueprint.nodes.length - 1 && (
                    <div
                      aria-hidden="true"
                      className={`hidden lg:flex items-center justify-center absolute -right-4 top-1/2 -translate-y-1/2 z-10 h-6 w-6 rounded-full border transition-colors duration-300 ${
                        isDone
                          ? "border-emerald-500/50 bg-emerald-500 text-white"
                          : isCurrent
                          ? "border-[var(--accent)] bg-[var(--accent)] text-white animate-pulse"
                          : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-subtle)]"
                      }`}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Dark-Slate Terminal Telemetry + Production Guardrails */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1">
            <div className="lg:col-span-8 rounded-2xl border border-slate-800 bg-[#0f172a] p-4 font-mono text-xs text-slate-200 space-y-2 min-h-[132px] shadow-inner">
              <div className="flex items-center justify-between text-[11px] text-slate-400 pb-2 border-b border-slate-800">
                <span className="inline-flex items-center gap-2">
                  <span className="flex gap-1" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-rose-500/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  </span>
                  <Activity className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                  <span>{isBn ? "এক্সিকিউশন টেলিমেট্রি" : "EXECUTION TELEMETRY"}</span>
                </span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-sky-300">
                  {completedSteps.length > 0
                    ? `${totalLatency}ms total`
                    : isBn
                    ? "প্রস্তুত"
                    : "IDLE"}
                </span>
              </div>

              {completedSteps.length === 0 && activeStep === -1 ? (
                <p className="text-slate-400 pt-2">
                  {isBn
                    ? "▶ ওপরে 'লাইভ ডেমো চালান' ক্লিক করলে রিয়েল-টাইম ওয়ার্কফ্লো লগ এখানে দেখা যাবে।"
                    : "▶ Click 'Run Live Demo' above to stream step-by-step workflow telemetry."}
                </p>
              ) : (
                <div className="space-y-1.5 pt-1">
                  {blueprint.nodes.map((node, idx) => {
                    const isDone = completedSteps.includes(idx);
                    const isCurrent = activeStep === idx;
                    if (!isDone && !isCurrent) return null;
                    return (
                      <div
                        key={node.id}
                        className="flex items-start gap-2 text-slate-200"
                      >
                        <span
                          className={
                            isDone ? "text-emerald-400" : "text-sky-400"
                          }
                        >
                          {isDone ? "✓" : "●"}
                        </span>
                        <span className="leading-relaxed">
                          {isCurrent
                            ? `${isBn ? node.labelBn : node.labelEn}...`
                            : isBn
                            ? node.logBn
                            : node.logEn}
                        </span>
                      </div>
                    );
                  })}
                  {completedSteps.length === blueprint.nodes.length && (
                    <div className="pt-1 text-emerald-400 font-semibold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {isBn
                          ? `ওয়ার্কফ্লো সফলভাবে সম্পন্ন (${totalLatency}ms)`
                          : `Workflow completed with zero errors (${totalLatency}ms)`}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--fg-subtle)]">
                <ShieldCheck className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  {isBn ? "প্রোডাকশন গার্ডরেইল" : "Production Guardrails"}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(isBn ? blueprint.guardrailsBn : blueprint.guardrailsEn).map(
                  (guard) => (
                    <span
                      key={guard}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg)]"
                    >
                      <Zap className="w-3 h-3 text-[var(--accent)]" aria-hidden="true" />
                      {guard}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
