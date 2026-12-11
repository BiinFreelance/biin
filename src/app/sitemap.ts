import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { work } from "@/content/work";
import { getAllPosts } from "@/lib/insights";
import { env } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    "/work",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/insights",
    ...services.map((item) => `/services/${item.slug}`),
    ...work.map((item) => `/work/${item.slug}`),
  ];
  return [
    ...paths.map((path) => ({
      url: new URL(path, env.NEXT_PUBLIC_SITE_URL).toString(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...getAllPosts().map((post) => ({
      url: new URL(
        `/insights/${post.slug}`,
        env.NEXT_PUBLIC_SITE_URL,
      ).toString(),
      lastModified: post.updatedAt ?? post.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
