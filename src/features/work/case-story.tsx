import Link from "next/link";
import type { Route } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Counter } from "@/components/motion/counter";
import type { CaseStudy } from "@/content/work";
import { CaseCover } from "./case-cover";
import { ChapterNav } from "./chapter-nav";

export function CaseStory({
  study,
  next,
}: {
  study: CaseStudy;
  next: CaseStudy;
}) {
  const chapters = [
    { id: "challenge", title: "The challenge", body: study.challenge },
    { id: "approach", title: "Our approach", body: study.approach },
    { id: "outcome", title: "The outcome", body: study.outcome },
  ];
  return (
    <article data-work-story className="theme-light bg-bg text-fg">
      <header className="pt-28 md:pt-36">
        <CaseCover study={study} story scrollReveal>
          <p className="eyebrow text-white">
            BIIN / Concept study / {study.year}
          </p>
          <div className="text-white">
            <p className="eyebrow mb-5">{study.tags.join(" / ")}</p>
            <h1 className="type-display max-w-5xl font-semibold">
              {study.client}
            </h1>
            <p className="type-lead mt-5 max-w-2xl">{study.result}</p>
          </div>
        </CaseCover>
      </header>
      <Container>
        <dl className="border-line grid gap-6 border-b py-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Client", study.client + " (concept)"],
            ["Year", String(study.year)],
            ["Scope", study.scope],
            ["Result", study.result],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="eyebrow text-muted">{label}</dt>
              <dd className="mt-3 text-lg font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-12 py-24 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-24">
          <div className="hidden lg:block">
            <ChapterNav />
          </div>
          <div className="space-y-28">
            {chapters.map((chapter, index) => (
              <section
                key={chapter.id}
                id={chapter.id}
                className="scroll-mt-32"
              >
                <p className="eyebrow text-accent mb-6">0{index + 1} / 03</p>
                <h2 className="type-h2 max-w-3xl">{chapter.title}</h2>
                <p className="type-lead text-muted mt-8 max-w-3xl">
                  {chapter.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </Container>
      <section
        className="theme-maroon bg-bg text-fg py-20 md:py-28"
        aria-labelledby="results-heading"
      >
        <Container>
          <p className="eyebrow text-muted">Illustrative concept figures</p>
          <h2 id="results-heading" className="type-h2 mt-4">
            The shape of the work.
          </h2>
          <div className="border-line mt-14 grid border-t border-l sm:grid-cols-3">
            {study.stats.map((stat) => (
              <div
                key={stat.label}
                className="border-line border-r border-b p-7 md:p-10"
              >
                <p className="type-h2 tabular-nums">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-muted mt-5">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <figure className="theme-blush bg-bg text-fg py-24 md:py-36">
        <Container>
          <span
            aria-hidden="true"
            className="text-accent block text-[9rem] leading-[.6]"
          >
            “
          </span>
          <blockquote className="type-h2 mt-10 max-w-5xl">
            {study.quote}
          </blockquote>
          <figcaption className="eyebrow text-muted mt-9">
            Concept pull quote · not a client testimonial
          </figcaption>
        </Container>
      </figure>
      <Link
        href={`/work/${next.slug}` as Route}
        className="group block focus-visible:outline-offset-[-4px]"
        data-cursor="Next case"
      >
        <CaseCover study={next} story>
          <div className="flex items-start justify-between text-white">
            <p className="eyebrow">Next project / Concept study</p>
            <ArrowUpRight
              aria-hidden="true"
              className="size-9 transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2"
            />
          </div>
          <div className="text-white">
            <h2 className="type-display max-w-5xl font-semibold">
              {next.client}
            </h2>
            <p className="type-lead mt-5">{next.result}</p>
          </div>
        </CaseCover>
      </Link>
    </article>
  );
}
