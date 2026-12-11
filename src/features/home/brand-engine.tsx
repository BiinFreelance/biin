"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogoAssembled } from "@/components/brand/logo-parts";
import { Blueprint } from "./blueprint";
import styles from "./construction.module.css";

type Mode = "build" | "grow";
const modes: Mode[] = ["build", "grow"];

function BuildPanels() {
  return (
    <>
      <motion.div layoutId="engine-main" className={styles.engineCard}>
        <span className="eyebrow text-muted">Build / editor</span>
        <div className={styles.editorDots} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <pre className={styles.codeLine}>
          {
            'import Link from "next/link";\nexport const future = () => <Link href="/">Build</Link>;'
          }
        </pre>
      </motion.div>
      <motion.div layoutId="engine-secondary" className={styles.engineCard}>
        <span className="eyebrow text-muted">Lighthouse / demo</span>
        <strong>100</strong>
        <div
          className={styles.scoreRings}
          aria-label="Four illustrative perfect scores"
        >
          {[0, 1, 2, 3].map((i) => (
            <svg key={i} viewBox="0 0 36 36" aria-hidden="true">
              <circle
                cx="18"
                cy="18"
                r="14"
                fill="none"
                stroke="currentColor"
                strokeOpacity=".18"
                strokeWidth="3"
              />
              <circle
                className={styles.scoreRing}
                cx="18"
                cy="18"
                r="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="88"
              />
            </svg>
          ))}
        </div>
      </motion.div>
      <motion.div layoutId="engine-tertiary" className={styles.engineCard}>
        <span className="eyebrow text-muted">Reliability / demo</span>
        <strong>99.99%</strong>
        <svg
          viewBox="0 0 160 36"
          className={styles.sparkline}
          aria-hidden="true"
        >
          <path
            d="M0 25L18 22 35 26 52 16 68 21 86 11 103 16 120 9 139 13 160 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </motion.div>
    </>
  );
}

function GrowPanels() {
  return (
    <>
      <motion.div layoutId="engine-main" className={styles.engineCard}>
        <span className="eyebrow text-muted">Revenue / demo</span>
        <strong>4.2× ROAS</strong>
        <svg
          viewBox="0 0 300 90"
          className={styles.growthLine}
          aria-hidden="true"
        >
          <path
            d="M4 79C42 74 57 66 86 70S143 53 168 50 213 41 235 25 273 15 296 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
      </motion.div>
      <motion.div layoutId="engine-secondary" className={styles.engineCard}>
        <span className="eyebrow text-muted">Search / demo</span>
        <div className={styles.serp}>
          <span>biin / search result</span>
          <strong>#9 → #1</strong>
          <span>Relevant answers, easier to find.</span>
        </div>
      </motion.div>
      <motion.div layoutId="engine-tertiary" className={styles.engineCard}>
        <span className="eyebrow text-muted">Organic / demo</span>
        <strong>+212%</strong>
        <span className="text-muted text-sm">Illustrative traffic growth</span>
      </motion.div>
    </>
  );
}

export function BrandEngine() {
  const [mode, setMode] = useState<Mode>("build");
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [intro, setIntro] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (!sessionStorage.getItem("biin-construction-seen")) {
        sessionStorage.setItem("biin-construction-seen", "1");
        requestAnimationFrame(() => setIntro(true));
      }
    } catch {
      /* Storage may be unavailable; the finished logo remains visible. */
    }
  }, []);
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(Boolean(entry?.isIntersecting)),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (
      paused ||
      !visible ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setInterval(
      () => setMode((current) => (current === "build" ? "grow" : "build")),
      5000,
    );
    return () => clearInterval(timer);
  }, [paused, visible]);
  useEffect(() => {
    const node = logoRef.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let frame = 0;
    const source = node.getBoundingClientRect();
    const draw = () => {
      const target = document
        .querySelector("header svg")
        ?.getBoundingClientRect();
      if (!target) return;
      const progress = Math.min(
        1,
        Math.max(0, window.scrollY / (window.innerHeight * 0.4)),
      );
      const naturalY = source.top - window.scrollY;
      const dx = (target.left - source.left) * progress;
      const dy = (target.top - naturalY) * progress;
      const scale = 1 + (target.width / source.width - 1) * progress;
      node.style.transform = `translate(${dx}px,${dy}px) scale(${scale})`;
      node.style.opacity = String(1 - Math.max(0, (progress - 0.75) / 0.25));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    draw();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const choose = (next: Mode) => {
    setMode(next);
    setPaused(true);
  };
  return (
    <div
      ref={rootRef}
      data-intro={intro ? "play" : "complete"}
      data-visible={visible}
      className={styles.engine}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setPaused(false);
      }}
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        event.currentTarget.style.setProperty("--tilt-y", `${x * 8}deg`);
        event.currentTarget.style.setProperty("--tilt-x", `${-y * 8}deg`);
        event.currentTarget.style.setProperty("--parallax-x", `${x * 12}px`);
        event.currentTarget.style.setProperty("--parallax-y", `${y * 12}px`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--tilt-x");
        event.currentTarget.style.removeProperty("--tilt-y");
        event.currentTarget.style.removeProperty("--parallax-x");
        event.currentTarget.style.removeProperty("--parallax-y");
      }}
    >
      <Blueprint />
      <div className={styles.engineInner}>
        <div className={styles.engineTop}>
          <span className="eyebrow">The BIIN engine</span>
          <span className="eyebrow">Demo UI</span>
        </div>
        <div ref={logoRef} className={styles.flightLogo}>
          <LogoAssembled className={styles.engineLogo} />
        </div>
        <div
          role="tablist"
          aria-label="Brand Engine modes"
          className={styles.engineTabs}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            const next: Mode = mode === "build" ? "grow" : "build";
            choose(next);
            tabRefs.current[modes.indexOf(next)]?.focus();
          }}
        >
          {modes.map((item, index) => (
            <button
              key={item}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`engine-tab-${item}`}
              type="button"
              role="tab"
              aria-controls="engine-panel"
              aria-selected={mode === item}
              tabIndex={mode === item ? 0 : -1}
              onClick={() => choose(item)}
              className={mode === item ? styles.engineTabActive : undefined}
            >
              {item === "build" ? "Build" : "Grow"}
            </button>
          ))}
        </div>
        <div
          id="engine-panel"
          role="tabpanel"
          aria-labelledby={`engine-tab-${mode}`}
          className={styles.engineCards}
        >
          <AnimatePresence mode="wait">
            {mode === "build" ? (
              <motion.div
                key="build"
                className={styles.engineCardGrid}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <BuildPanels />
              </motion.div>
            ) : (
              <motion.div
                key="grow"
                className={styles.engineCardGrid}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <GrowPanels />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
