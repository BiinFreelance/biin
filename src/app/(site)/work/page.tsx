import { PageHero } from "@/components/layout/page-hero";
import { WorkIndex } from "@/features/work/work-index";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(
  "Work",
  "Selected digital projects by BIIN.",
  "/work",
);
export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Proof, in numbers."
        lead="Four illustrative project stories. Explore how connected thinking turns a challenge into a clearer next move."
      />
      <WorkIndex initialTag={tag || "All"} />
    </>
  );
}
