"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (
      !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)")
        .matches
    )
      return;
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    let x = -100,
      y = -100,
      currentX = -100,
      currentY = -100;
    const update = () => {
      currentX += (x - currentX) * 0.22;
      currentY += (y - currentY) * 0.22;
      node.style.transform = `translate3d(${currentX}px,${currentY}px,0)`;
      frame =
        Math.abs(x - currentX) + Math.abs(y - currentY) > 0.2
          ? requestAnimationFrame(update)
          : 0;
    };
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      node.style.opacity = "1";
      const zone = (event.target as Element).closest("[data-cursor],a,button");
      const label = zone?.getAttribute("data-cursor") || (zone ? "Open" : "");
      node.dataset.label = label;
      node.textContent = label;
      node.dataset.active = label ? "true" : "false";
      if (!frame) frame = requestAnimationFrame(update);
    };
    const leave = () => {
      node.style.opacity = "0";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <div ref={ref} aria-hidden="true" className="custom-cursor" />;
}
