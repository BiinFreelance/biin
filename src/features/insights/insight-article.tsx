import Link from "next/link";
import type { Route } from "next";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { HomeCta } from "@/features/home/cta";
import { getAdjacent, getRelated, type InsightPost } from "@/lib/insights";
import { env } from "@/lib/env";
import { InsightCover } from "./insight-cover";
import { InsightCard } from "./insight-card";
import { ArticleBody } from "./article-body";
import { ReadingTools, UsefulVote } from "./article-interactions";
import styles from "./insights.module.css";

export function InsightArticle({ post }: { post: InsightPost }) {
  const adjacent = getAdjacent(post.slug);
  return (
    <article className="theme-light bg-bg text-fg">
      <header className="pt-40 pb-10 md:pt-52">
        <Container>
          <nav aria-label="Breadcrumb" className="text-muted mb-8 text-sm">
            <Link href="/insights" className="hover:underline">
              Insights
            </Link>{" "}
            /{" "}
            <Link
              href={
                `/insights?category=${encodeURIComponent(post.category)}` as Route
              }
              className="hover:underline"
            >
              {post.category}
            </Link>
          </nav>
          <span className="bg-surface-2 text-accent rounded-full px-4 py-2 text-xs font-semibold tracking-widest uppercase">
            {post.category}
          </span>
          <h1 className="type-h1 mt-8 max-w-[18ch] font-semibold text-balance">
            {post.title}
          </h1>
          <p className="type-lead text-muted mt-7 max-w-3xl">{post.excerpt}</p>
          <div className="border-line mt-10 flex flex-wrap items-center gap-4 border-t pt-5">
            <span
              className="bg-accent text-accent-fg grid size-12 place-items-center rounded-full text-sm font-bold"
              aria-hidden="true"
            >
              {post.authorInfo.initials}
            </span>
            <div>
              <span className="block text-sm font-semibold">
                {post.authorInfo.name} · {post.authorInfo.role}
              </span>
              <span className="text-muted block text-xs">
                <time dateTime={post.publishedAt}>
                  {new Date(`${post.publishedAt}T00:00:00Z`).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      timeZone: "UTC",
                    },
                  )}
                </time>{" "}
                · {post.minutes} min read
              </span>
              {post.updatedAt && (
                <span className="text-muted text-xs">
                  Updated {post.updatedAt}
                </span>
              )}
            </div>
          </div>
        </Container>
      </header>
      <div
        className={`${styles.articleCover} mx-auto mb-16 aspect-video w-full max-w-[1600px] overflow-hidden md:rounded-3xl`}
      >
        <InsightCover post={post} priority />
      </div>
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)_minmax(0,2fr)]">
          <ReadingTools
            headings={post.headings}
            title={post.title}
            url={new URL(
              `/insights/${post.slug}`,
              env.NEXT_PUBLIC_SITE_URL,
            ).toString()}
          />
          <div className="min-w-0">
            <ArticleBody source={post.body} />
            <div className="mt-12 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={
                    `/insights?category=${encodeURIComponent(post.category)}` as Route
                  }
                  className="border-line rounded-full border px-4 py-2 text-sm"
                >
                  {tag}
                </Link>
              ))}
            </div>
            <div className="border-line mt-10 flex gap-5 border-t pt-8">
              <span className="bg-accent text-accent-fg grid size-16 shrink-0 place-items-center rounded-full font-semibold">
                {post.authorInfo.initials}
              </span>
              <div>
                <h2 className="font-semibold">{post.authorInfo.name}</h2>
                <p className="text-muted text-sm">{post.authorInfo.bio}</p>
                <a
                  href={post.authorInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent mt-2 inline-block text-sm underline"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
            <UsefulVote />
          </div>
        </div>
        <section className="mt-24 pb-16" aria-labelledby="related-heading">
          <div className="mb-8 flex items-end justify-between gap-5">
            <div>
              <p className="eyebrow text-accent mb-3">Keep reading</p>
              <h2 id="related-heading" className="type-h2 font-semibold">
                Related insights
              </h2>
            </div>
            <ButtonLink href="/insights" variant="outline">
              All insights
            </ButtonLink>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {getRelated(post, 3).map((item) => (
              <InsightCard key={item.slug} post={item} />
            ))}
          </div>
        </section>
        <nav
          aria-label="Adjacent insights"
          className="border-line grid gap-4 border-t py-10 md:grid-cols-2"
        >
          {adjacent.previous && (
            <Link
              href={`/insights/${adjacent.previous.slug}` as Route}
              className="theme-blush bg-bg text-fg group relative overflow-hidden rounded-3xl p-8"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-20 group-focus-visible:opacity-20"
              >
                <InsightCover post={adjacent.previous} />
              </span>
              <span className="eyebrow text-accent relative">
                Previous article
              </span>
              <span className="type-h3 relative mt-4 block font-semibold">
                {adjacent.previous.title}
              </span>
            </Link>
          )}
          {adjacent.next && (
            <Link
              href={`/insights/${adjacent.next.slug}` as Route}
              className="theme-maroon bg-bg text-fg group relative overflow-hidden rounded-3xl p-8"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-20 group-focus-visible:opacity-20"
              >
                <InsightCover post={adjacent.next} />
              </span>
              <span className="eyebrow text-muted relative">Next article</span>
              <span className="type-h3 relative mt-4 block font-semibold">
                {adjacent.next.title}
              </span>
            </Link>
          )}
        </nav>
      </Container>
      <section className="theme-blush bg-bg text-fg py-24">
        <Container>
          <h2 className="type-h2 max-w-3xl font-semibold">
            Want results like this? Let&apos;s talk.
          </h2>
          <div className="mt-8">
            <HomeCta
              label="Start a conversation"
              href="/contact?topic=insights"
            />
          </div>
        </Container>
      </section>
    </article>
  );
}
