"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { LogoAssembled } from "@/components/brand/logo-parts";

const InteractiveLogo = dynamic(
  () => import("./footer-logo-interactive").then((module) => module.FooterLogo),
  { ssr: false },
);

export function FooterLogoGate() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref}>
      {ready ? (
        <InteractiveLogo />
      ) : (
        <LogoAssembled decorative className="text-accent" />
      )}
    </div>
  );
}
