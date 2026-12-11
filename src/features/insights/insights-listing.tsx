import Link from "next/link";
import type { Route } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { env } from "@/lib/env";
import {
  categories,
  getAllPosts,
  getByCategory,
  getFeatured,
  toInsightSummary,
  type InsightCategory,
} from "@/lib/insights";
import { InsightCover } from "./insight-cover";
import { PostMeta } from "./insight-card";
import { InsightsGrid } from "./insights-grid";

export const pageSize = 9;
export function InsightsListing({
  category,
  page = 1,
}: {
  category?: InsightCategory;
  page?: number;
}) {
  const all = getAllPosts();
  const filtered = category ? getByCategory(category) : all;
  const posts = filtered.slice((page - 1) * pageSize, page * pageSize);
  const pageCount = Math.ceil(filtered.length / pageSize);
  const featured = getFeatured();
  const url = (n: number) =>
    n === 1
      ? `/insights${category ? `?category=${encodeURIComponent(category)}` : ""}`
      : `/insights/page/${n}${category ? `?category=${encodeURIComponent(category)}` : ""}`;
  const pageUrl = new URL(url(page), env.NEXT_PUBLIC_SITE_URL).toString();
  const json = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `BIIN Insights${page > 1 ? ` · Page ${page}` : ""}`,
      url: pageUrl,
      hasPart: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: new URL(
          `/insights/${post.slug}`,
          env.NEXT_PUBLIC_SITE_URL,
        ).toString(),
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: env.NEXT_PUBLIC_SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Insights",
          item: new URL("/insights", env.NEXT_PUBLIC_SITE_URL).toString(),
        },
        ...(page > 1
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: `Page ${page}`,
                item: pageUrl,
              },
            ]
          : []),
      ],
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(json).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        eyebrow="Insights"
        title="Notes on building, shipping and growing."
        lead="Thoughts from the people connecting product engineering, brand and growth."
      />
      <section className="theme-light bg-bg text-fg pb-28">
        <Container>
          <InsightsGrid
            posts={posts.map(toInsightSummary)}
            intro={
              <>
                {page === 1 && featured && (
                  <Link
                    href={`/insights/${featured.slug}` as Route}
                    className="theme-maroon bg-bg text-fg group mb-14 grid overflow-hidden rounded-3xl md:grid-cols-[3fr_2fr]"
                  >
                    <div className="aspect-video overflow-hidden">
                      <InsightCover
                        post={featured}
                        className="transition-transform group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-7 md:p-10">
                      <span className="eyebrow text-muted">
                        Featured / {featured.category}
                      </span>
                      <h2 className="type-h3 mt-5 font-semibold">
                        {featured.title}
                      </h2>
                      <p className="text-muted mt-4">{featured.excerpt}</p>
                      <div className="mt-8">
                        <PostMeta post={featured} />
                      </div>
                    </div>
                  </Link>
                )}
              </>
            }
            filters={
              <nav
                aria-label="Insight categories"
                className="theme-light bg-bg/95 sticky top-20 z-30 -mx-5 mb-12 flex gap-2 overflow-x-auto px-5 py-4 backdrop-blur md:top-24"
              >
                <Link
                  href="/insights"
                  aria-current={!category ? "page" : undefined}
                  className={`rounded-full border px-5 py-2 text-sm font-semibold whitespace-nowrap ${!category ? "bg-accent text-accent-fg border-accent" : "border-line"}`}
                >
                  All <span className="opacity-70">{all.length}</span>
                </Link>
                {categories.map((item) => (
                  <Link
                    key={item}
                    href={
                      `/insights?category=${encodeURIComponent(item)}` as Route
                    }
                    aria-current={category === item ? "page" : undefined}
                    className={`rounded-full border px-5 py-2 text-sm font-semibold whitespace-nowrap ${category === item ? "bg-accent text-accent-fg border-accent" : "border-line"}`}
                  >
                    {item}{" "}
                    <span className="opacity-70">
                      {all.filter((post) => post.category === item).length}
                    </span>
                  </Link>
                ))}
              </nav>
            }
          />
          {pageCount > 1 && (
            <nav
              aria-label="Insight pages"
              className="mt-14 flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                href={url(Math.max(1, page - 1)) as Route}
                aria-disabled={page === 1}
                className="border-line rounded-full border px-4 py-2"
              >
                Prev
              </Link>
              {Array.from({ length: pageCount }, (_, i) => (
                <Link
                  key={i}
                  href={url(i + 1) as Route}
                  aria-current={page === i + 1 ? "page" : undefined}
                  className="border-line rounded-full border px-4 py-2"
                >
                  {i + 1}
                </Link>
              ))}
              <Link
                href={url(Math.min(pageCount, page + 1)) as Route}
                aria-disabled={page === pageCount}
                className="border-line rounded-full border px-4 py-2"
              >
                Next
              </Link>
            </nav>
          )}
        </Container>
      </section>
    </>
  );
}
