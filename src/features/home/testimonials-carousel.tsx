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
        className="rounded-card border-line bg-surface-2 absolute inset-x-4 top-3 bottom-0 rotate-1 border"
      />
      <div
        className="rounded-card border-line bg-surface relative flex min-h-80 flex-col justify-between overflow-hidden border p-7 md:min-h-88 md:p-12"
        aria-live={announcing ? "polite" : "off"}
        aria-atomic="true"
      >
        <span
          aria-hidden="true"
          className="text-accent absolute top-1 right-8 hidden text-[8rem] leading-none opacity-15 md:right-12 md:block"
        >
          “
        </span>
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
            <blockquote className="relative max-w-4xl text-[clamp(1.65rem,3vw,3rem)] leading-[1.2] font-normal tracking-[-0.035em]">
              “{current.quote}”
            </blockquote>
            <figcaption className="text-muted mt-8 text-sm">
              <strong className="text-fg block">{current.name}</strong>
              <span>{current.role}</span>
              <span className="text-accent ml-2">· {current.metric}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="border-line mt-8 flex items-center justify-between border-t pt-5">
          <span className="eyebrow text-muted text-[.62rem]">
            Client perspective · illustrative
          </span>
          <div className="flex gap-2">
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
      </div>
    </div>
  );
}
