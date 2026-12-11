"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { work, workFilters } from "@/content/work";
import { CaseCard } from "./case-card";

export function WorkIndex({ initialTag }: { initialTag: string }) {
  const [tag, setTag] = useState(initialTag);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const sync = () =>
      setTag(new URLSearchParams(location.search).get("tag") || "All");
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const visible =
    tag === "All" ? work : work.filter((study) => study.tags.includes(tag));
  const choose = (event: MouseEvent<HTMLAnchorElement>, next: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    setTag(next);
    const url = new URL(location.href);
    if (next === "All") url.searchParams.delete("tag");
    else url.searchParams.set("tag", next);
    history.pushState(null, "", url);
  };
  return (
    <section
      className="theme-light bg-bg text-fg pb-28 md:pb-40"
      aria-label="Selected projects"
    >
      <Container>
        <h2 className="sr-only">Selected projects</h2>
        <div className="border-line flex flex-wrap items-center justify-between gap-5 border-b pb-8">
          <p className="eyebrow text-muted">Explore by discipline</p>
          <nav aria-label="Filter work" className="flex flex-wrap gap-2">
            {workFilters.map((filter) => (
              <a
                key={filter}
                href={
                  filter === "All"
                    ? "/work"
                    : `/work?tag=${encodeURIComponent(filter)}`
                }
                onClick={(event) => choose(event, filter)}
                aria-current={tag === filter ? "page" : undefined}
                className={`rounded-pill border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-offset-2 ${tag === filter ? "border-accent bg-accent text-accent-fg" : "border-line bg-surface text-fg hover:border-accent"}`}
              >
                {filter}
              </a>
            ))}
          </nav>
        </div>
        <div aria-live="polite" className="sr-only">
          {visible.length} projects shown
        </div>
        {visible.length === 0 ? (
          <div className="py-24 text-center">
            <h2 className="type-h3">No projects found for “{tag}”.</h2>
            <p className="text-muted mt-4">
              Try another discipline or see every concept study.
            </p>
            <Link
              href="/work"
              className="text-accent mt-6 inline-block font-semibold underline underline-offset-4"
            >
              View all work
            </Link>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-10 pt-8 md:grid-cols-2 md:gap-y-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((study, index) => (
                <motion.div
                  key={study.slug}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -24 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.35,
                    delay: reduceMotion ? 0 : index * 0.04,
                  }}
                  className="min-w-0 md:odd:mt-20"
                >
                  <CaseCard study={study} gallery />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </Container>
    </section>
  );
}
