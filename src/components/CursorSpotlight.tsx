"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export function CursorSpotlight() {
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-50 bg-[var(--accent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 z-30 hidden md:block"
        aria-hidden="true"
        style={{
          background: `radial-gradient(620px circle at ${pos.x}px ${pos.y}px, var(--accent-glow), transparent 75%)`,
        }}
      />
    </>
  );
}
