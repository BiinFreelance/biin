import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { env } from "@/lib/env";

export function buildInsightMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const base = buildMetadata(title, description, path);
  return {
    ...base,
    alternates: {
      canonical: new URL(path, env.NEXT_PUBLIC_SITE_URL),
      types: { "application/rss+xml": "/insights/rss.xml" },
    },
  };
}
