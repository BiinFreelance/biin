"use client";

import { useEffect, useRef, useState } from "react";
import { LogoAssembled } from "@/components/brand/logo-parts";
import styles from "./footer.module.css";

export function FooterLogo() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && entry.intersectionRatio >= 0.2) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`${styles.logoStage} ${active ? styles.logoActive : ""}`}
      data-cursor="Open"
    >
      <LogoAssembled decorative className="text-accent" />
    </div>
  );
}
