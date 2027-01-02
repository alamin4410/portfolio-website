"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { uiCopy } from "@/data/translations";
import { useTheme } from "./ThemeProvider";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

export function AiAssistant() {
  const { lang } = useTheme();
  const t = uiCopy[lang].ai;

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [pastHero, setPastHero] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 180);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length, loading, open]);

  const displayMessages: ChatMessage[] = [
    { role: "assistant", text: t.greeting },
    ...messages,
  ];

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || "I couldn't process that right now. Please use the Contact form!",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Network error—feel free to reach out directly via WhatsApp or Email!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 transition-opacity duration-200 ${
        !open && !pastHero ? "lg:opacity-100 opacity-0 pointer-events-none lg:pointer-events-auto" : "opacity-100"
      }`}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[370px] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
            role="dialog"
            aria-label="AI Portfolio Assistant"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[var(--fg)]">
                    {t.title}
                  </div>
                  <div className="text-[10px] font-mono text-[var(--fg-subtle)]">
                    {t.subtitle}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close AI Assistant"
                className="rounded-full p-1 text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="max-h-72 overflow-y-auto p-4 space-y-3 text-xs"
            >
              {displayMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      m.role === "user"
                        ? "bg-[var(--accent)] text-[var(--accent-fg)] font-medium"
                        : "bg-[var(--bg-subtle)] text-[var(--fg)] border border-[var(--border)]"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="text-[11px] font-mono text-[var(--fg-subtle)]">
                  {t.thinking}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {t.prompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => sendMessage(p)}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[10px] text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-[var(--border)] p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                className="flex-1 bg-transparent px-2 py-1 text-xs text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)] disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close AI Assistant" : "Open AI Portfolio Assistant"}
        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs font-semibold text-[var(--accent-fg)] shadow-lg transition-transform hover:scale-105 cursor-pointer"
      >
        <Bot className="w-4 h-4" aria-hidden="true" />
        <span>{t.btn}</span>
      </button>
    </div>
  );
}
