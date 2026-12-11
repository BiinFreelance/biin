"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis();
    const scrollTop = () => lenis.scrollTo(0, { duration: 1.2 });
    window.addEventListener("biin:scroll-top", scrollTop);
    let frame = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      window.removeEventListener("biin:scroll-top", scrollTop);
    };
  }, []);
  return null;
}
