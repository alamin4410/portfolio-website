"use client";

import React, { useEffect, useState } from "react";
import { Monitor, Smartphone, Tablet, X } from "lucide-react";

type ViewportMode = "desktop" | "mobile" | "tablet";

const NEXT_MODE: Record<ViewportMode, ViewportMode> = {
  desktop: "mobile",
  mobile: "tablet",
  tablet: "desktop",
};

export function ViewportPreview({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ViewportMode>("desktop");
  const [isIframe, setIsIframe] = useState(false);

  useEffect(() => {
    const insideIframe = window.self !== window.top;
    if (insideIframe) {
      requestAnimationFrame(() => setIsIframe(true));
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "F12") {
        e.preventDefault();
        if (insideIframe) {
          window.parent.postMessage({ type: "CYCLE_VIEWPORT" }, "*");
        } else {
          setMode((prev) => NEXT_MODE[prev]);
        }
      } else if (e.key === "Escape" && !insideIframe) {
        setMode((prev) => (prev !== "desktop" ? "desktop" : prev));
      }
    };

    const onMessage = (e: MessageEvent) => {
      if (e.data?.type === "CYCLE_VIEWPORT") {
        setMode((prev) => NEXT_MODE[prev]);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  if (isIframe || mode === "desktop") {
    return <>{children}</>;
  }

  const width = mode === "mobile" ? 390 : 768;
  const height = mode === "mobile" ? 844 : 1024;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-4 px-4">
      {/* Floating Device Switcher Bar */}
      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-full border border-slate-800 bg-slate-900/95 px-4 py-2 text-xs shadow-xl">
        <span className="font-mono text-teal-400 font-semibold mr-1">
          F12 Preview:
        </span>

        <button
          onClick={() => setMode("mobile")}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 cursor-pointer transition-colors ${
            mode === "mobile"
              ? "bg-teal-500 text-slate-950 font-semibold"
              : "text-slate-300 hover:bg-slate-800"
          }`}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Mobile (390px)</span>
        </button>

        <button
          onClick={() => setMode("tablet")}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 cursor-pointer transition-colors ${
            mode === "tablet"
              ? "bg-teal-500 text-slate-950 font-semibold"
              : "text-slate-300 hover:bg-slate-800"
          }`}
        >
          <Tablet className="w-3.5 h-3.5" />
          <span>Tablet (768px)</span>
        </button>

        <button
          onClick={() => setMode("desktop")}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-slate-300 hover:bg-slate-800 cursor-pointer"
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Desktop</span>
        </button>

        <button
          onClick={() => setMode("desktop")}
          aria-label="Exit preview mode"
          className="ml-1 rounded-full p-1 text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Real Responsive Device Frame */}
      <div
        className="rounded-[28px] border-[6px] border-slate-800 bg-white shadow-2xl overflow-hidden transition-all duration-200"
        style={{ width: `${width + 12}px`, maxWidth: "100%", height: `min(${height}px, calc(100vh - 96px))` }}
      >
        <iframe
          src="/"
          title={`${mode} responsive preview`}
          className="w-full h-full border-0 bg-white"
        />
      </div>
    </div>
  );
}
