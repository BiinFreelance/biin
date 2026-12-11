"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Tri } from "@/components/brand/tri";

export function ProcessLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const top = useTransform(
    scrollYProgress,
    (value) => `${Math.round(value * 100)}%`,
  );
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 w-6"
    >
      <svg
        viewBox="0 0 24 400"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d="M4 0V95H20V195H4V295H20V400"
          fill="none"
          stroke="var(--surface-line)"
          strokeWidth="1"
        />
        <motion.path
          d="M4 0V95H20V195H4V295H20V400"
          fill="none"
          stroke="var(--surface-accent)"
          strokeWidth="2"
          style={{ pathLength: scrollYProgress }}
          className="motion-reduce:hidden"
        />
      </svg>
      <motion.div
        style={{ top }}
        className="absolute left-0 motion-reduce:top-0!"
      >
        <Tri className="text-accent size-3" />
      </motion.div>
    </div>
  );
}
