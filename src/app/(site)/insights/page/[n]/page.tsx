import { notFound } from "next/navigation";
import {
  InsightsListing,
  pageSize,
} from "@/features/insights/insights-listing";
import { getAllPosts } from "@/lib/insights";
import { buildInsightMetadata } from "@/features/insights/metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return Array.from(
    { length: Math.max(0, Math.ceil(getAllPosts().length / pageSize) - 1) },
    (_, i) => ({ n: String(i + 2) }),
  );
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ n: string }>;
}) {
  const { n } = await params;
  return buildInsightMetadata(
    `Insights · Page ${n}`,
    "More ideas from BIIN.",
    `/insights/page/${n}`,
  );
}
export default async function InsightsPageNumber({
  params,
}: {
  params: Promise<{ n: string }>;
}) {
  const { n } = await params;
  const page = Number(n);
  if (
    !Number.isInteger(page) ||
    page < 2 ||
    page > Math.ceil(getAllPosts().length / pageSize)
  )
    notFound();
  return <InsightsListing page={page} />;
}
