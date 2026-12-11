"use client";
import { useRef, useState } from "react";
import type { InsightSummary } from "@/lib/insights";
import { InsightCard } from "./insight-card";

export function HomeInsightsCarousel({ posts }: { posts: InsightSummary[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  function go(index: number) {
    const next = Math.max(0, Math.min(posts.length - 1, index));
    ref.current?.children[next]?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "nearest",
      inline: "start",
    });
    setActive(next);
  }
  return (
    <div className="md:hidden">
      <div
        ref={ref}
        role="region"
        aria-label="Latest insights"
        tabIndex={0}
        onScroll={(event) => {
          const el = event.currentTarget;
          setActive(
            Math.round(el.scrollLeft / Math.max(1, el.clientWidth * 0.86)),
          );
        }}
        className="-mr-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5"
      >
        <div className="w-[86%] shrink-0 snap-start">
          <InsightCard post={posts[0]!} variant="feature" />
        </div>
        {posts.slice(1).map((post) => (
          <div key={post.slug} className="w-[86%] shrink-0 snap-start">
            <InsightCard post={post} variant="normal" />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1" aria-label="Insight carousel position">
          {posts.map((post, index) => (
            <button
              key={post.slug}
              type="button"
              onClick={() => go(index)}
              aria-label={`Go to insight ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              className="grid size-7 place-items-center rounded-full"
            >
              <span
                className={`size-2 rounded-full ${active === index ? "bg-accent" : "bg-line"}`}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            aria-label="Previous insight"
            className="border-line size-11 rounded-full border disabled:opacity-40"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            disabled={active === posts.length - 1}
            aria-label="Next insight"
            className="border-line size-11 rounded-full border disabled:opacity-40"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
