import { InsightsListing } from "@/features/insights/insights-listing";
import { buildInsightMetadata } from "@/features/insights/metadata";

export const metadata = buildInsightMetadata(
  "Insights",
  "Notes on building, shipping and growing from BIIN.",
  "/insights",
);
export default function InsightsPage() {
  return <InsightsListing />;
}
