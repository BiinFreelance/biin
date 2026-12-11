import { PageHero } from "@/components/layout/page-hero";
import { PhasePlaceholder } from "@/components/layout/phase-placeholder";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(
  "Work",
  "Selected digital projects by BIIN.",
  "/work",
);
export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Work"
        lead="A place for projects, partnerships, and measurable outcomes."
      />
      <PhasePlaceholder />
    </>
  );
}
