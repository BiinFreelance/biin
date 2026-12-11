"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    // Touch input should keep the browser's native momentum and gesture handling.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      reducedMotion.matches ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      const scrollTop = () =>
        window.scrollTo({
          top: 0,
          behavior: reducedMotion.matches ? "instant" : "smooth",
        });
      window.addEventListener("biin:scroll-top", scrollTop);
      return () => window.removeEventListener("biin:scroll-top", scrollTop);
    }

    const lenis = new Lenis({
      smoothWheel: true,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });
    const lenisScrollTop = () => lenis.scrollTo(0, { duration: 1.2 });
    window.addEventListener("biin:scroll-top", lenisScrollTop);
    let frame = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      window.removeEventListener("biin:scroll-top", lenisScrollTop);
    };
  }, []);
  return null;
}
