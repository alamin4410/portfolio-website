import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollToPlugin);
}

/**
 * Smoothly glides the viewport to a target section ID with header offset,
 * updates URL hash cleanly, and triggers a subtle arrival aura highlight.
 */
export function scrollToSection(hrefOrId: string) {
  if (typeof window === "undefined") return;

  if (!hrefOrId.startsWith("#") && hrefOrId !== "top" && document.getElementById(hrefOrId) === null) {
    window.location.href = hrefOrId;
    return;
  }

  const id = hrefOrId.startsWith("#") ? hrefOrId.slice(1) : hrefOrId;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (id === "top") {
    if (prefersReduced) {
      window.scrollTo({ top: 0 });
      return;
    }
    gsap.to(window, {
      scrollTo: { y: 0, autoKill: true },
      duration: 0.9,
      ease: "power3.inOut",
    });
    return;
  }

  const targetEl = document.getElementById(id);
  if (!targetEl) return;

  const triggerArrivalPulse = () => {
    targetEl.classList.remove("section-arrival-pulse");
    void targetEl.offsetWidth;
    targetEl.classList.add("section-arrival-pulse");
    window.setTimeout(() => {
      targetEl.classList.remove("section-arrival-pulse");
    }, 1100);
  };

  if (prefersReduced) {
    targetEl.scrollIntoView();
    triggerArrivalPulse();
    return;
  }

  const distance = Math.abs(
    targetEl.getBoundingClientRect().top + window.scrollY - window.scrollY
  );
  const duration = Math.min(1.15, Math.max(0.65, distance / 1800));

  gsap.to(window, {
    scrollTo: { y: targetEl, offsetY: 76, autoKill: true },
    duration,
    ease: "power3.inOut",
    onComplete: triggerArrivalPulse,
  });
}
