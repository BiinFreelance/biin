import Link from "next/link";
import type { Route } from "next";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/work";
import { CaseCover } from "./case-cover";

export function CaseCard({
  study,
  gallery = false,
}: {
  study: CaseStudy;
  gallery?: boolean;
}) {
  return (
    <Link
      href={`/work/${study.slug}` as Route}
      data-cursor={gallery ? "View case" : "Drag / View"}
      className="group rounded-card border-line bg-surface text-fg block min-w-0 overflow-hidden border focus-visible:outline-3 focus-visible:outline-offset-4"
    >
      <CaseCover study={study}>
        <div className="flex justify-end">
          <ArrowUpRight
            aria-hidden="true"
            className="size-7 text-white transition-transform duration-300 group-hover:rotate-45 group-focus-visible:rotate-45"
          />
        </div>
        <span className="eyebrow rounded-pill border-line bg-surface text-fg w-fit border px-4 py-2">
          Concept study
        </span>
      </CaseCover>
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
