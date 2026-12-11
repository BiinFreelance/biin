import Link from "next/link";
import type { Route } from "next";
import { InsightCover } from "./insight-cover";
import type { InsightSummary } from "@/lib/insights";
import styles from "./insights.module.css";

export function PostMeta({ post }: { post: InsightSummary }) {
  return (
    <span className="text-muted flex flex-wrap items-center gap-x-2 text-xs">
      <span
        aria-hidden="true"
        className="bg-accent text-accent-fg grid size-7 place-items-center rounded-full text-[10px] font-semibold"
      >
        {post.authorInfo.initials}
      </span>
      <span>{post.authorInfo.name}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={post.publishedAt}>
        {new Date(`${post.publishedAt}T00:00:00Z`).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        })}
      </time>
      <span aria-hidden="true">·</span>
      <span>{post.minutes} min read</span>
    </span>
  );
}

export function InsightCard({
  post,
  variant = "normal",
  index,
  query = "",
}: {
  post: InsightSummary;
  variant?: "normal" | "feature" | "compact" | "headline";
  index?: number;
  query?: string;
}) {
  function highlighted(value: string) {
    if (!query) return value;
    const at = value.toLowerCase().indexOf(query.toLowerCase());
    if (at < 0) return value;
    return (
      <>
        {value.slice(0, at)}
        <mark className="bg-accent text-accent-fg">
          {value.slice(at, at + query.length)}
        </mark>
        {value.slice(at + query.length)}
      </>
    );
  }
  const href = `/insights/${post.slug}` as Route;
  return (
    <article
      className={`${styles.card} group border-line bg-surface text-fg relative flex h-full ${variant === "compact" ? "flex-row" : "flex-col"} overflow-hidden rounded-3xl border ${variant === "headline" ? "p-6" : ""}`}
    >
      {variant !== "headline" && (
        <div
          className={`${styles.coverClip} ${variant === "compact" ? "aspect-square w-36 shrink-0 sm:w-44" : "aspect-video w-full"}`}
        >
          <InsightCover post={post} className={styles.coverScale} />
        </div>
      )}
      <div
        className={`${variant === "compact" ? "min-w-0 flex-1 p-5" : variant === "headline" ? "" : "flex flex-1 flex-col p-6 md:p-8"}`}
      >
        <div className="text-accent mb-4 flex items-center justify-between gap-4 text-xs font-semibold tracking-widest uppercase">
          <span>
            {index != null ? `${String(index).padStart(2, "0")} / ` : ""}
            {post.category}
          </span>
          <span className={styles.arrow} aria-hidden="true">
            ↗
          </span>
        </div>
        <h3
          className={`${variant === "feature" ? "type-h3" : "text-lg md:text-xl"} leading-tight font-semibold`}
        >
          <Link href={href} data-cursor="Read" className={styles.stretched}>
            {highlighted(post.title)}
          </Link>
        </h3>
        {(variant === "feature" || variant === "normal") && (
          <p className="text-muted mt-4 flex-1 leading-relaxed">
            {highlighted(post.excerpt)}
          </p>
        )}
        {query &&
          post.tags.some((tag) =>
            tag.toLowerCase().includes(query.toLowerCase()),
          ) && (
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags
                .filter((tag) =>
                  tag.toLowerCase().includes(query.toLowerCase()),
                )
                .map((tag) => (
                  <span
                    key={tag}
                    className="bg-surface-2 text-accent rounded-full px-2 py-1 text-xs"
                  >
                    {highlighted(tag)}
                  </span>
                ))}
            </div>
          )}
        <div className="mt-5">
          <PostMeta post={post} />
        </div>
      </div>
    </article>
  );
}
