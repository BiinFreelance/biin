import { getAllPosts } from "@/lib/insights";
import { env } from "@/lib/env";

export const dynamic = "force-static";
function xml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
export function GET() {
  const origin = env.NEXT_PUBLIC_SITE_URL;
  const items = getAllPosts()
    .map(
      (post) =>
        `<item><title>${xml(post.title)}</title><link>${xml(new URL(`/insights/${post.slug}`, origin).toString())}</link><guid isPermaLink="true">${xml(new URL(`/insights/${post.slug}`, origin).toString())}</guid><description>${xml(post.excerpt)}</description><pubDate>${new Date(`${post.publishedAt}T00:00:00Z`).toUTCString()}</pubDate><category>${xml(post.category)}</category></item>`,
    )
    .join("");
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>BIIN Insights</title><link>${xml(new URL("/insights", origin).toString())}</link><description>Notes on building, shipping and growing.</description><language>en</language>${items}</channel></rss>`;
  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
