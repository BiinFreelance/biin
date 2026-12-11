"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import type { Route } from "next";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Bot,
  ChartNoAxesCombined,
  Cloud,
  Code2,
  Search,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import {
  services,
  serviceDetails,
  type Service,
  type ServiceKind,
} from "@/content/services";
import styles from "./services.module.css";

const filters: { value: ServiceKind; label: string }[] = [
  { value: "all", label: "All" },
  { value: "technology", label: "Technology" },
  { value: "marketing", label: "Marketing" },
];
const icons = [Code2, Cloud, Search, ChartNoAxesCombined, Sparkles, Bot];

export function ServiceIndex({ initialKind }: { initialKind: ServiceKind }) {
  const reduceMotion = useReducedMotion();
  const [kind, setKind] = useState(initialKind);
  const [preview, setPreview] = useState<Service | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  useEffect(() => {
    const onPop = () => {
      const value = new URLSearchParams(window.location.search).get("kind");
      setKind(value === "technology" || value === "marketing" ? value : "all");
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      cancelAnimationFrame(frame.current);
    };
  }, []);
  const choose = (next: ServiceKind) => {
    setKind(next);
    setPreview(null);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("kind");
    else url.searchParams.set("kind", next);
    window.history.pushState(null, "", url);
  };
  const positionPreview = (event: PointerEvent<HTMLElement>) => {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      ).matches
    )
      return;
    const x = Math.min(event.clientX + 24, window.innerWidth - 292);
    const y = Math.min(event.clientY + 18, window.innerHeight - 232);
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (previewRef.current)
        previewRef.current.style.transform = `translate3d(${Math.max(12, x)}px, ${Math.max(12, y)}px, 0)`;
    });
  };
  const visible = services.filter(
    (service) =>
      kind === "all" || serviceDetails[service.slug]?.category === kind,
  );
  return (
    <section
      className="theme-light bg-bg text-fg pb-24 md:pb-36"
      aria-labelledby="services-index-heading"
    >
      <Container>
        <div className="border-line flex flex-col justify-between gap-6 border-b pb-7 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-accent">The full picture</p>
            <h2
              id="services-index-heading"
              className="type-h3 mt-3 font-normal"
            >
              Choose where to begin.
            </h2>
          </div>
          <div
            role="tablist"
            aria-label="Filter services"
            className="border-line bg-surface rounded-pill inline-flex w-fit flex-wrap gap-1 border p-1"
            onKeyDown={(event) => {
              const index = filters.findIndex(
                (filter) => filter.value === kind,
              );
              const nextIndex =
                event.key === "ArrowRight"
                  ? (index + 1) % filters.length
                  : event.key === "ArrowLeft"
                    ? (index + filters.length - 1) % filters.length
                    : event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? filters.length - 1
                        : -1;
              if (nextIndex < 0) return;
              event.preventDefault();
              const next = filters[nextIndex]!.value;
              choose(next);
              document.getElementById(`filter-${next}`)?.focus();
            }}
          >
            {filters.map((filter) => (
              <a
                key={filter.value}
                id={`filter-${filter.value}`}
                role="tab"
                aria-selected={kind === filter.value}
                aria-controls="services-filter-panel"
                tabIndex={0}
                href={
                  filter.value === "all"
                    ? "/services"
                    : `/services?kind=${filter.value}`
                }
                onClick={(event) => {
                  if (
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey
                  )
                    return;
                  event.preventDefault();
                  choose(filter.value);
                }}
                className={`${styles.filter} ${kind === filter.value ? styles.filterActive : ""}`}
              >
                {filter.label}
              </a>
            ))}
          </div>
        </div>
        <div
          id="services-filter-panel"
          role="tabpanel"
          aria-labelledby={`filter-${kind}`}
          className="border-line border-b"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((service) => {
              const originalIndex = services.findIndex(
                (item) => item.slug === service.slug,
              );
              const Icon = icons[originalIndex] ?? Code2;
              return (
                <motion.div
                  key={service.slug}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -20 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35 }}
                  className="border-line border-t"
                >
                  <Link
                    href={`/services/${service.slug}` as Route}
                    className={`${styles.serviceRow} group grid items-center gap-4 py-7 focus-visible:outline-offset-[-4px] md:grid-cols-[5rem_minmax(0,1fr)_minmax(13rem,22rem)_4rem] md:gap-8 md:py-10`}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") {
                        setPreview(service);
                        positionPreview(event);
                      }
                    }}
                    onPointerMove={positionPreview}
                    onPointerLeave={() => setPreview(null)}
                    onFocus={() => setPreview(null)}
                  >
                    <span className="eyebrow text-accent self-start pt-2">
                      {String(originalIndex + 1).padStart(2, "0")}
                    </span>
                    <h2 className="type-h3 font-medium transition-transform duration-300 motion-safe:group-hover:translate-x-3 motion-safe:group-focus-visible:translate-x-3">
                      {service.title}
                    </h2>
                    <p className="text-muted max-w-xs text-sm md:text-base">
                      {service.summary}
                    </p>
                    <span className="text-accent flex items-center justify-between md:justify-end">
                      <Icon
                        aria-hidden="true"
                        className="size-6"
                        strokeWidth={1.5}
                      />
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-5 md:hidden"
                      />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </Container>
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`${styles.preview} theme-maroon bg-bg text-fg border-line rounded-card fixed top-0 left-0 z-60 w-68 overflow-hidden border p-5 shadow-2xl ${preview ? styles.previewVisible : ""}`}
      >
        {preview && (
          <>
            <div className={`${styles.previewArt} mb-5`}>
              <IconPreview
                category={
                  serviceDetails[preview.slug]?.category ?? "technology"
                }
              />
            </div>
            <p className="eyebrow text-muted">{preview.kind}</p>
            <p className="mt-1 text-lg font-semibold">{preview.title}</p>
            <ul className="text-muted mt-3 space-y-1 text-xs">
              {preview.deliverables.map((item) => (
                <li key={item}>↗ {item}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

function IconPreview({ category }: { category: "technology" | "marketing" }) {
  return (
    <div className="relative grid size-full place-items-center">
      <span className="text-accent text-7xl font-light">
        {category === "technology" ? "{ }" : "↗"}
      </span>
      <span className="border-line absolute inset-4 rounded-full border opacity-35" />
      <span className="border-line absolute inset-8 rounded-full border opacity-25" />
    </div>
  );
}
