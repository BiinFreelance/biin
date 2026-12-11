"use client";

import { useRef, type PointerEvent, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { StepLine } from "@/components/brand/step-line";
import { Container } from "@/components/ui/container";
import { aboutCopy } from "@/content/about";

export function AboutTimeline() {
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const move = (direction: number) => {
    scroller.current?.scrollBy({
      left: direction * 340,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  const beginDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = "true";
  };
  const dragMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    event.currentTarget.scrollLeft =
      drag.current.left - (event.clientX - drag.current.x);
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  };
  return (
    <section
      className="theme-dark section-y bg-bg text-fg"
      aria-labelledby="about-timeline-title"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow text-accent mb-6">
              {aboutCopy.timeline.eyebrow}
            </p>
            <h2 id="about-timeline-title" className="type-h2 max-w-3xl">
              {aboutCopy.timeline.title}
            </h2>
            <p className="text-muted mt-5 max-w-2xl">
              {aboutCopy.timeline.note}
            </p>
          </div>
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label={aboutCopy.timeline.backwardLabel}
              className="border-line hover:bg-surface rounded-full border p-3 focus-visible:outline-offset-2"
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label={aboutCopy.timeline.forwardLabel}
              className="border-line hover:bg-surface rounded-full border p-3 focus-visible:outline-offset-2"
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
        <div
          ref={scroller}
          role="region"
          tabIndex={0}
          aria-label={aboutCopy.timeline.regionLabel}
          onKeyDown={onKeyDown}
          onPointerDown={beginDrag}
          onPointerMove={dragMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="mt-14 overflow-visible md:cursor-grab md:[scrollbar-color:var(--surface-line)_transparent] md:overflow-x-auto md:overscroll-x-contain md:pb-8 md:data-[dragging=true]:cursor-grabbing md:data-[dragging=true]:select-none"
        >
          <div className="md:min-w-[85rem]">
            <StepLine className="text-accent hidden h-9 w-full md:block" />
            <ol className="border-line grid gap-9 border-l pl-6 md:mt-8 md:grid-cols-5 md:gap-0 md:border-0 md:pl-0">
              {aboutCopy.timeline.milestones.map((milestone, index) => (
                <li
                  key={milestone.year}
                  className="md:border-line relative md:border-l md:px-7"
                >
                  <span
                    aria-hidden="true"
                    className="bg-accent absolute top-1 -left-[1.72rem] size-2 rotate-45 md:-top-11 md:left-[-.3rem]"
                  />
                  <p className="eyebrow text-accent">
                    {milestone.year} / 0{index + 1}
                  </p>
                  <h3 className="type-h3 mt-5">{milestone.title}</h3>
                  <p className="text-muted mt-4 max-w-xs leading-relaxed">
                    {milestone.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
