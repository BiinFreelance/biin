"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { Container } from "@/components/ui/container";
import { homeCopy } from "@/content/home";
import styles from "./home.module.css";

export function HorizontalShowcase({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [travel, setTravel] = useState(0);
  const lastProgress = useRef(0);
  const skewReset = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!enabled || !sectionRef.current) return;
    const delta = latest - lastProgress.current;
    lastProgress.current = latest;
    const skew = Math.max(-3, Math.min(3, delta * 420));
    sectionRef.current.style.setProperty("--cover-skew", `${skew}deg`);
    clearTimeout(skewReset.current);
    skewReset.current = setTimeout(
      () => sectionRef.current?.style.setProperty("--cover-skew", "0deg"),
      130,
    );
  });

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    const measure = () => {
      const canPin = media.matches && navigator.maxTouchPoints === 0;
      setEnabled(canPin);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!viewport || !track) return;
        setTravel(
          canPin ? Math.max(0, track.scrollWidth - viewport.clientWidth) : 0,
        );
      });
    };
    const observer = new ResizeObserver(measure);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    media.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
      clearTimeout(skewReset.current);
    };
  }, []);

  useEffect(() => {
    if (!enabled || travel <= 0) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const revealFocusedCard = (event: FocusEvent) => {
      const card = event.target;
      if (!(card instanceof HTMLAnchorElement) || card.parentElement !== track)
        return;
      const cardLeft =
        card.getBoundingClientRect().left - track.getBoundingClientRect().left;
      requestAnimationFrame(() =>
        window.scrollTo({
          top: section.offsetTop + Math.min(travel, cardLeft),
          behavior: "instant",
        }),
      );
    };
    track.addEventListener("focusin", revealFocusedCard);
    return () => track.removeEventListener("focusin", revealFocusedCard);
  }, [enabled, travel]);

  const pinned = enabled && travel > 0;
  return (
    <section
      ref={sectionRef}
      data-enhanced={enabled}
      className={`${styles.showcase} theme-light bg-bg text-fg`}
      style={pinned ? { height: `calc(100svh + ${travel}px)` } : undefined}
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-svh flex-col justify-center overflow-hidden py-16"
            : "section-y"
        }
      >
        <Container>
          <div className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-muted mb-5">{homeCopy.work.eyebrow}</p>
              <h2 className="type-h2 font-normal">{homeCopy.work.title}</h2>
            </div>
            <p className="text-muted max-w-md">{homeCopy.work.lead}</p>
          </div>
          <div ref={viewportRef} className="overflow-hidden">
            <motion.div
              ref={trackRef}
              className={styles.track}
              style={pinned ? { x } : undefined}
            >
              {children}
            </motion.div>
          </div>
          <div className="mt-9 flex items-center gap-5">
            <span className="eyebrow text-muted">01 — 04</span>
            <div className="bg-line h-px flex-1">
              <motion.div
                className="bg-accent h-px origin-left"
                style={pinned ? { scaleX: scrollYProgress } : { scaleX: 1 }}
              />
            </div>
            <span className="eyebrow text-muted">Scroll to explore</span>
          </div>
        </Container>
      </div>
    </section>
  );
}
