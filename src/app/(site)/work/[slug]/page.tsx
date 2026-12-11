import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { PhasePlaceholder } from "@/components/layout/phase-placeholder";
import { work } from "@/content/work";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = work.find((item) => item.slug === slug);
  return buildMetadata(
    project?.client ?? "Work",
    "A BIIN project.",
    `/work/${slug}`,
  );
}
export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = work.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title={project.client}
        lead="A project story is coming soon."
      />
      <PhasePlaceholder />
    </>
  );
}
