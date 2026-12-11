import { notFound } from "next/navigation";
import { InsightsListing } from "@/features/insights/insights-listing";
import { buildInsightMetadata } from "@/features/insights/metadata";
import type { InsightCategory } from "@/lib/insights";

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
  return Object.keys(bySlug).map((category) => ({ category }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const name = bySlug[category];
  if (!name) return {};
  return buildInsightMetadata(
    `${name} Insights`,
    `BIIN articles about ${name}.`,
    `/insights?category=${encodeURIComponent(name)}`,
  );
}
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const name = bySlug[category];
  if (!name) notFound();
  return <InsightsListing category={name} />;
}
