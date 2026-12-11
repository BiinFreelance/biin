import { notFound } from "next/navigation";
import {
  InsightsListing,
  pageSize,
} from "@/features/insights/insights-listing";
import { getByCategory, type InsightCategory } from "@/lib/insights";
import { buildInsightMetadata } from "@/features/insights/metadata";

const bySlug: Record<string, InsightCategory> = {
  engineering: "Engineering",
  cloud: "Cloud",
  seo: "SEO",
  performance: "Performance",
  "brand-social": "Brand & Social",
  ai: "AI",
};
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.entries(bySlug).flatMap(([category, name]) =>
    Array.from(
      {
        length: Math.max(
          0,
          Math.ceil(getByCategory(name).length / pageSize) - 1,
        ),
      },
      (_, i) => ({ category, n: String(i + 2) }),
    ),
  );
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; n: string }>;
}) {
  const { category, n } = await params;
  const name = bySlug[category];
  if (!name) return {};
  return buildInsightMetadata(
    `${name} Insights · Page ${n}`,
    `More BIIN articles about ${name}.`,
    `/insights/page/${n}?category=${encodeURIComponent(name)}`,
  );
}
export default async function CategoryPageNumber({
  params,
}: {
  params: Promise<{ category: string; n: string }>;
}) {
  const { category, n } = await params;
  const name = bySlug[category];
  const page = Number(n);
  if (
    !name ||
    !Number.isInteger(page) ||
    page < 2 ||
    page > Math.ceil(getByCategory(name).length / pageSize)
  )
    notFound();
  return <InsightsListing category={name} page={page} />;
}
