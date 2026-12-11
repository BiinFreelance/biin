import { PageHero } from "@/components/layout/page-hero";
import { PhasePlaceholder } from "@/components/layout/phase-placeholder";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("About", "Meet BIIN.", "/about");
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title="About BIIN"
        lead="People and process behind every digital possibility."
      />
      <PhasePlaceholder />
    </>
  );
}
