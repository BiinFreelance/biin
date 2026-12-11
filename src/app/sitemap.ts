import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { work } from "@/content/work";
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
    ...services.map((item) => `/services/${item.slug}`),
    ...work.map((item) => `/work/${item.slug}`),
  ];
  return paths.map((path) => ({
    url: new URL(path, env.NEXT_PUBLIC_SITE_URL).toString(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
