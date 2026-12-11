import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/insights";
import { insightOgSize, renderInsightOg } from "@/features/insights/og-image";

export const size = insightOgSize;
export const contentType = "image/png";
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return renderInsightOg(post);
}
