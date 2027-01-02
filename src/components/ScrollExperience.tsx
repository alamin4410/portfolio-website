"use client";

import React, { useEffect, useState } from "react";
import { scrollToSection } from "@/lib/scrollToSection";

const CHAPTERS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "automation", label: "Sandbox" },
  { id: "open-source", label: "GitHub" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function ScrollExperience() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>

      {/* Top Scroll Progress Rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#1b3b2b] via-[#b85635] to-[#b85635] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Side Chapter Dots on Wide Desktop */}
      <nav
        aria-label="Section chapters"
        className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
      >
        {CHAPTERS.map((chap) => {
          const isActive = activeId === chap.id;
          return (
            <button
              key={chap.id}
              onClick={() => scrollToSection(chap.id)}
              aria-label={`Jump to ${chap.label}`}
              className="group flex items-center gap-2.5 cursor-pointer py-0.5"
            >
              <span
                className={`text-[10px] font-mono uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? "opacity-100 text-[#b85635] font-semibold translate-x-0"
                    : "opacity-0 group-hover:opacity-100 text-[var(--fg-muted)] translate-x-1 group-hover:translate-x-0"
                }`}
              >
                {chap.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? "h-2.5 w-2.5 bg-[#b85635] ring-4 ring-[#b85635]/20"
                    : "h-2 w-2 bg-[var(--border-strong)] group-hover:bg-[#b85635]/70"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
