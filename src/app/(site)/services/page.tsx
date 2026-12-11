import { PageHero } from "@/components/layout/page-hero";
import { PhasePlaceholder } from "@/components/layout/phase-placeholder";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(
  "Services",
  "Explore BIIN's digital services.",
  "/services",
);
export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Services"
        lead="Digital, creative, and technical capabilities for what comes next."
      />
      <PhasePlaceholder />
    </>
  );
}
