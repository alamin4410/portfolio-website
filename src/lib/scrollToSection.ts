/**
 * Zero-delay "Click + Open" #8 Focus Blur Dissolve section-switching:
 * Jumps immediately on click (0ms wait) and runs an ultra-snappy 160ms
 * GPU-accelerated Focus Blur Dissolve on arrival.
 */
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

  if (id === "top") {
    window.scrollTo({ top: 0, behavior: "auto" });
  } else if (targetEl) {
    const top = targetEl.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
  }

  if (prefersReduced) return;

  const mainEl = document.querySelector("main") as HTMLElement | null;
  if (!mainEl) return;

  mainEl.classList.remove("focus-blur-in");
  void mainEl.offsetWidth;
  mainEl.classList.add("focus-blur-in");
}
