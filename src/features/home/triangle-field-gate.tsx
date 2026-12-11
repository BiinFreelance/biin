"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const TriangleField = dynamic(
  () => import("./triangle-field").then((module) => module.TriangleField),
  { ssr: false },
);
export function TriangleFieldGate() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = ref.current;
    if (!node) return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      timer = window.setTimeout(() => setReady(true), 1600);
      observer.disconnect();
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-48"
    >
      {ready && <TriangleField />}
    </div>
  );
}
