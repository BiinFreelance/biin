"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { homeCopy } from "@/content/home";

const quotes = homeCopy.testimonials.quotes;
export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [announcing, setAnnouncing] = useState(false);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const pointerX = useRef<number | null>(null);
  const advance = (direction: number, user = true) => {
    setIndex(
      (current) => (current + direction + quotes.length) % quotes.length,
    );
    setAnnouncing(user);
  };
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(Boolean(entry?.isIntersecting)),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (paused || !visible || reduced) return;
    const timer = setInterval(() => advance(1, false), 6000);
    return () => clearInterval(timer);
  }, [paused, visible, reduced]);
  const current = quotes[index];
  if (!current) return null;
  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label="Illustrative testimonials"
      tabIndex={0}
      className="rounded-card relative focus-visible:outline-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setPaused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          advance(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          advance(-1);
        }
      }}
      onPointerDown={(event) => {
        pointerX.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (pointerX.current === null) return;
        const delta = event.clientX - pointerX.current;
        if (Math.abs(delta) > 50) advance(delta < 0 ? 1 : -1);
        pointerX.current = null;
      }}
    >
      <div
        aria-hidden="true"
        className="rounded-card border-line bg-surface-2 absolute inset-x-5 top-4 bottom-0 rotate-2 border"
      />
      <div
        aria-hidden="true"
        className="rounded-card border-line bg-surface absolute inset-x-2 top-2 bottom-0 -rotate-1 border"
      />
      <div
        className="rounded-card border-line bg-surface relative min-h-80 overflow-hidden border p-7 md:min-h-96 md:p-12"
        aria-live={announcing ? "polite" : "off"}
        aria-atomic="true"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${quotes.length}`}
            initial={reduced ? false : { opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: -30 }}
            transition={{ duration: reduced ? 0 : 0.35 }}
          >
            <blockquote className="type-h3 max-w-4xl font-normal">
              “{current.quote}”
            </blockquote>
            <figcaption className="border-line text-muted mt-9 border-t pt-5 text-sm">
              <strong className="text-fg">{current.name}</strong> ·{" "}
              {current.role}
              <span className="text-accent ml-2">{current.metric}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="absolute right-6 bottom-6 flex gap-2">
          <button
            type="button"
            onClick={() => advance(-1)}
            aria-label="Previous testimonial"
            className="border-line text-fg hover:bg-surface-2 grid size-11 place-items-center rounded-full border"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => advance(1)}
            aria-label="Next testimonial"
            className="border-line text-fg hover:bg-surface-2 grid size-11 place-items-center rounded-full border"
          >
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
      <p className="eyebrow text-muted mt-5">
        0{index + 1} / 0{quotes.length} · Illustrative quote
      </p>
    </div>
  );
}
