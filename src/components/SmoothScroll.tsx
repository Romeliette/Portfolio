"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let lenis: Lenis | null = null;

/** onClick for links to the home page: also lands at the very top, even when already there. */
export function scrollHomeToTop(e: React.MouseEvent) {
  // Leave "open in new tab" clicks alone.
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

  const smooth = window.location.pathname === "/";
  if (lenis) lenis.scrollTo(0, { immediate: !smooth });
  else window.scrollTo({ top: 0 });
}

/** Inertial ("heavy") scrolling. Skipped when the user prefers reduced motion. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({
      lerp: 0.085, // lower = more lag / glide
      wheelMultiplier: 0.9,
      anchors: { offset: -88 }, // clear the sticky header
    });

    lenis = instance;

    let raf = 0;
    const loop = (time: number) => {
      instance.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      instance.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
