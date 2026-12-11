"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { InsightSummary } from "@/lib/insights";
import { InsightCard } from "./insight-card";
import { NewsletterCard } from "./newsletter-card";

export function InsightsGrid({
  posts,
  intro,
  filters,
}: {
  posts: InsightSummary[];
  intro?: ReactNode;
  filters?: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const filtered = useMemo(
    () =>
      posts.filter((post) =>
        `${post.title} ${post.excerpt} ${post.tags.join(" ")}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ),
    [posts, query],
  );
  return (
    <>
      <div className="border-line bg-surface relative -mt-8 mb-10 flex max-w-xl items-center rounded-full border px-5 shadow-sm">
        <label htmlFor="insights-search" className="sr-only">
          Search insights
        </label>
        <span aria-hidden="true" className="text-muted">
          ⌕
        </span>
        <input
          ref={input}
          id="insights-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search ideas, topics and tags"
          className="min-h-14 min-w-0 flex-1 bg-transparent px-3 outline-none"
        />
        <kbd className="text-muted hidden text-xs sm:inline">⌘K / Ctrl+K</kbd>
      </div>
      {intro}
      {filters}
      <p role="status" aria-live="polite" className="text-muted mb-5 text-sm">
        {filtered.length} {filtered.length === 1 ? "article" : "articles"}
      </p>
      {filtered.length ? (
        <div
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
          style={{ gridAutoFlow: "dense" }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.flatMap((post, index) => [
              <motion.div
                key={post.slug}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -12 }}
                className={index % 7 === 6 ? "xl:col-span-2" : ""}
              >
                <InsightCard post={post} query={query.trim()} />
              </motion.div>,
              ...(!query && posts.length > 6 && index === 5
                ? [
                    <div key="newsletter" className="md:col-span-2">
                      <NewsletterCard />
                    </div>,
                  ]
                : []),
            ])}
          </AnimatePresence>
        </div>
      ) : (
        <div className="theme-blush bg-bg text-fg rounded-3xl p-10">
          <h2 className="type-h3 font-semibold">No matching insights yet.</h2>
          <p className="text-muted mt-3">
            Try another search or clear the category filter.
          </p>
          <Link
            href="/insights"
            className="text-accent mt-5 inline-block font-semibold underline"
          >
            Clear filters ↗
          </Link>
        </div>
      )}
    </>
  );
}
