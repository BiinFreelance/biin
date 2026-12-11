import Link from "next/link";
import type { Route } from "next";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/work";
import styles from "./case-card.module.css";

export function CaseCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/work/${study.slug}` as Route}
      data-cursor="Drag / View"
      className="group rounded-card border-line bg-surface text-fg block min-w-0 overflow-hidden border focus-visible:outline-3 focus-visible:outline-offset-4"
    >
      <div
        className={`${styles.cover} relative flex h-52 items-end overflow-hidden p-6 md:h-64 md:p-8`}
        style={{ backgroundImage: study.cover }}
      >
        <span className="eyebrow rounded-pill border-line bg-surface text-fg border px-4 py-2">
          Concept study
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="absolute top-7 right-7 size-7 text-white transition-transform duration-300 group-hover:rotate-45 group-focus-visible:rotate-45"
        />
      </div>
      <div className="flex items-end justify-between gap-5 p-6 md:p-8">
        <div>
          <p className="eyebrow text-muted">
            {study.tags.join(" / ")} · {study.year}
          </p>
          <h3 className="type-h3 mt-3 font-semibold">{study.client}</h3>
          <p className="text-muted mt-2">{study.result}</p>
        </div>
        <span className="eyebrow text-accent hidden md:block">View story</span>
      </div>
    </Link>
  );
}
