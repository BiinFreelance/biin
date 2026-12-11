import Link from "next/link";
import type { Route } from "next";
import { ArrowUpRight, Plus } from "lucide-react";
import { Tri } from "@/components/brand/tri";
import { Container } from "@/components/ui/container";
import { HomeCta } from "@/features/home/cta";
import { CaseCard } from "@/features/work/case-card";
import {
  deliverySteps,
  serviceDetails,
  services,
  type Service,
} from "@/content/services";
import { work } from "@/content/work";
import { ServiceToc } from "./service-toc";
import styles from "./services.module.css";

export function ServiceDetail({ service }: { service: Service }) {
  const detail = serviceDetails[service.slug];
  if (!detail) return null;
  const related = work
    .filter((study) =>
      study.tags.some((tag) => detail.relatedTags.includes(tag)),
    )
    .slice(0, 2);
  const index = services.findIndex((item) => item.slug === service.slug);
  const next = services[(index + 1) % services.length]!;
  return (
    <>
      <div className="theme-light bg-bg text-fg pb-24 md:pb-36">
        <Container className="grid gap-14 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-20">
          <aside className="hidden lg:block">
            <ServiceToc />
          </aside>
          <div className="min-w-0">
            <section id="overview" className="scroll-mt-32 pb-20">
              <p className="eyebrow text-accent mb-5">01 / Overview</p>
              <h2 className="type-h2 max-w-3xl font-normal">
                Built for the next move.
              </h2>
              <p className="type-lead text-muted mt-8 max-w-3xl">
                {detail.overview}
              </p>
              <div className="border-line mt-10 flex flex-wrap gap-2 border-t pt-6">
                {service.engagementModels.map((model) => (
                  <span
                    key={model}
                    className="rounded-pill border-line bg-surface border px-4 py-2 text-xs font-semibold"
                  >
                    {model}
                  </span>
                ))}
              </div>
            </section>
            <section
              id="included"
              className="border-line scroll-mt-32 border-t py-20"
            >
              <p className="eyebrow text-accent mb-5">02 / Scope</p>
              <h2 className="type-h2 font-normal">What&apos;s included.</h2>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {detail.included.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-card border-line bg-surface min-h-56 border p-7"
                  >
                    <Tri className="text-accent size-4" />
                    <h3 className="type-h3 mt-9 font-medium">{item.title}</h3>
                    <p className="text-muted mt-4 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
            <section
              id="delivery"
              className="border-line scroll-mt-32 border-t py-20"
            >
              <p className="eyebrow text-accent mb-5">03 / Method</p>
              <h2 className="type-h2 font-normal">How we deliver.</h2>
              <div className="mt-10 grid gap-x-10 sm:grid-cols-2">
                {deliverySteps.map((step) => (
                  <article
                    key={step.number}
                    className="border-line flex gap-6 border-t py-7"
                  >
                    <span className="eyebrow text-accent pt-1">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="type-h3 font-medium">{step.title}</h3>
                      <p className="text-muted mt-3 max-w-sm text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
            <section
              id="tools"
              className="border-line scroll-mt-32 border-t py-20"
            >
              <p className="eyebrow text-accent mb-5">04 / Toolkit</p>
              <h2 className="type-h2 font-normal">Tools &amp; stack.</h2>
              <p className="text-muted mt-5 max-w-2xl">
                The exact mix follows your goals and existing systems. These are
                the disciplines and tools we may bring into the work.
              </p>
              <ul className="mt-8 flex flex-wrap gap-3">
                {detail.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-pill border-line bg-surface border px-5 py-3 text-sm"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </section>
            <section
              id="faqs"
              className="border-line scroll-mt-32 border-t py-20"
            >
              <p className="eyebrow text-accent mb-5">05 / Questions</p>
              <h2 className="type-h2 font-normal">Good to know.</h2>
              <div className="border-line mt-10 border-b">
                {service.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className={`${styles.faq} border-line border-t`}
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-lg font-medium marker:hidden">
                      {faq.question}
                      <Plus
                        aria-hidden="true"
                        className={`${styles.faqIcon} text-accent size-5 shrink-0`}
                      />
                    </summary>
                    <div className="text-muted max-w-2xl pb-6 leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>
            <section
              id="related-work"
              className="border-line scroll-mt-32 border-t pt-20"
            >
              <p className="eyebrow text-accent mb-5">06 / In practice</p>
              <div className="flex flex-wrap items-end justify-between gap-5">
                <h2 className="type-h2 font-normal">Related work.</h2>
                <Link
                  href="/work"
                  className="text-accent text-sm font-semibold underline underline-offset-4"
                >
                  All work ↗
                </Link>
              </div>
              <p className="text-muted mt-5 max-w-xl">
                Illustrative concept studies showing adjacent capabilities.
                Approved client stories will follow.
              </p>
              <div className="mt-10 grid gap-5 xl:grid-cols-2">
                {related.map((study) => (
                  <CaseCard key={study.slug} study={study} />
                ))}
              </div>
            </section>
          </div>
        </Container>
      </div>
      <section className="theme-blush bg-bg text-fg py-16">
        <Container className="flex flex-wrap items-center justify-between gap-8">
          <div>
            <p className="eyebrow text-accent">A useful first conversation</p>
            <h2 className="type-h3 mt-3 max-w-xl">
              Tell us where you want to go next.
            </h2>
          </div>
          <HomeCta href={`/contact?service=${service.slug}` as Route} />
        </Container>
      </section>
      <Link
        href={`/services/${next.slug}` as Route}
        className="theme-maroon bg-bg text-fg group hover:bg-surface block py-16 transition-colors md:py-24"
      >
        <Container>
          <div className="flex items-end justify-between gap-8">
            <div>
              <p className="eyebrow text-muted mb-6">
                Next service / {next.kind}
              </p>
              <h2 className="type-h2 max-w-4xl font-normal">{next.title}</h2>
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className="size-9 shrink-0 transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2"
            />
          </div>
        </Container>
      </Link>
    </>
  );
}
