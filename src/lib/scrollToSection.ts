/**
 * #8 Focus Blur Dissolve section-switching transition:
 * Softly blurs and dissolves the viewport, switches cleanly to the target
 * section (with header offset), and locks back into razor-sharp focus.
 */
let isSwitching = false;

export function scrollToSection(hrefOrId: string) {
  if (typeof window === "undefined") return;

  if (
    !hrefOrId.startsWith("#") &&
    hrefOrId !== "top" &&
    document.getElementById(hrefOrId) === null
  ) {
    window.location.href = hrefOrId;
    return;
  }

  const id = hrefOrId.startsWith("#") ? hrefOrId.slice(1) : hrefOrId;
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const targetEl = id === "top" ? null : document.getElementById(id);
  if (id !== "top" && !targetEl) return;

  const jumpToTarget = () => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    if (targetEl) {
      const top =
        targetEl.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    }
  };

  if (prefersReduced) {
    jumpToTarget();
    return;
  }

  const mainEl = document.querySelector("main") as HTMLElement | null;
  if (!mainEl) {
    jumpToTarget();
    return;
  }

  if (isSwitching) {
    jumpToTarget();
    return;
  }
  isSwitching = true;

  // Phase 1: Dissolve & Blur Out (200ms)
  mainEl.style.transition =
    "opacity 200ms ease, filter 200ms ease, transform 200ms ease";
  mainEl.style.opacity = "0.28";
  mainEl.style.filter = "blur(10px)";
  mainEl.style.transform = "scale(0.992)";

  window.setTimeout(() => {
    // Phase 2: Switch cleanly to target section
    jumpToTarget();

    // Phase 3: Focus & Crystallize In (340ms)
    requestAnimationFrame(() => {
      mainEl.style.transition =
        "opacity 340ms cubic-bezier(0.22, 1, 0.36, 1), filter 340ms cubic-bezier(0.22, 1, 0.36, 1), transform 340ms cubic-bezier(0.22, 1, 0.36, 1)";
      mainEl.style.opacity = "1";
      mainEl.style.filter = "blur(0px)";
      mainEl.style.transform = "scale(1)";

      window.setTimeout(() => {
        mainEl.style.transition = "";
        mainEl.style.opacity = "";
        mainEl.style.filter = "";
        mainEl.style.transform = "";
        isSwitching = false;
      }, 360);
    });
  }, 210);
}
