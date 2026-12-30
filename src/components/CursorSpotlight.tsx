"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export function CursorSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    let rafId = 0;
    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.background = `radial-gradient(620px circle at ${e.clientX}px ${e.clientY}px, var(--accent-glow), transparent 75%)`;
      });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-50 bg-[var(--accent)]"
        aria-hidden="true"
      />
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed inset-0 z-30 hidden md:block"
        aria-hidden="true"
      />
    </>
  );
}
