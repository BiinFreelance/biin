"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

const BrandEngine = dynamic(
  () => import("./brand-engine").then((module) => module.BrandEngine),
  { ssr: false },
);

export function BrandEngineGate({ fallback }: { fallback: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      timer = window.setTimeout(() => setReady(true), 900);
      observer.disconnect();
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);
  return <div ref={ref}>{ready ? <BrandEngine /> : fallback}</div>;
}
