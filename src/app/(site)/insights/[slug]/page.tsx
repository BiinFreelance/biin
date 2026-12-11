import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/insights";
import { buildInsightMetadata } from "@/features/insights/metadata";
import { env } from "@/lib/env";
import { InsightArticle } from "@/features/insights/insight-article";

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const base = buildInsightMetadata(
    post.title,
    post.excerpt,
    `/insights/${slug}`,
  );
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.authorInfo.name],
      images: [`/insights/${slug}/cover.png`],
    },
    authors: [{ name: post.authorInfo.name }],
  };
}
export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const url = new URL(`/insights/${slug}`, env.NEXT_PUBLIC_SITE_URL).toString();
  const json = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt ?? post.publishedAt,
      author: { "@type": "Person", name: post.authorInfo.name },
      image: new URL(
        `/insights/${slug}/cover.png`,
        env.NEXT_PUBLIC_SITE_URL,
      ).toString(),
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: env.NEXT_PUBLIC_SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Insights",
          item: new URL("/insights", env.NEXT_PUBLIC_SITE_URL).toString(),
        },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(json).replace(/</g, "\\u003c"),
        }}
      />
      <InsightArticle post={post} />
    </>
  );
}
