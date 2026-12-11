import type { Metadata } from "next";
import { env } from "@/lib/env";

export function buildMetadata(
  title: string,
  description: string,
  path = "",
): Metadata {
  const url = new URL(path, env.NEXT_PUBLIC_SITE_URL);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image" },
  };
}
