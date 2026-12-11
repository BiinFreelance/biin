import { PageHero } from "@/components/layout/page-hero";
import { ServiceIndex } from "@/features/services/service-index";
import { EngagementStrip } from "@/features/services/engagement-strip";
import type { ServiceKind } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(
  "Services",
  "Explore BIIN's digital services.",
  "/services",
);
export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string }>;
}) {
  const { kind: requestedKind } = await searchParams;
  const kind: ServiceKind =
    requestedKind === "technology" || requestedKind === "marketing"
      ? requestedKind
      : "all";
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Everything between idea and revenue."
        lead="Engineering, cloud, search, performance, brand and automation: six connected ways to build what comes next."
      />
      <ServiceIndex initialKind={kind} />
      <EngagementStrip />
    </>
  );
}
