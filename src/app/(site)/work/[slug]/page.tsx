import { notFound } from "next/navigation";
import { work } from "@/content/work";
import { CaseStory } from "@/features/work/case-story";
import { buildMetadata } from "@/lib/seo";
import { env } from "@/lib/env";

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
  const study = work.find((item) => item.slug === slug);
  if (!study) notFound();
  const metadata = buildMetadata(
    `${study.client} — Concept study`,
    `${study.result} An illustrative BIIN project story.`,
    `/work/${slug}`,
  );
  return {
    ...metadata,
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      url: new URL(`/work/${slug}`, env.NEXT_PUBLIC_SITE_URL),
      type: "article" as const,
    },
  };
}
export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = work.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const study = work[index]!;
  const next = work[(index + 1) % work.length]!;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${study.client} — Concept study`,
    description: study.result,
    url: new URL(`/work/${study.slug}`, env.NEXT_PUBLIC_SITE_URL).toString(),
    dateCreated: String(study.year),
    creator: { "@type": "Organization", name: "BIIN" },
    keywords: study.tags.join(", "),
    isBasedOn: "Illustrative concept; not a commissioned client project",
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <CaseStory study={study} next={next} />
    </>
  );
}
