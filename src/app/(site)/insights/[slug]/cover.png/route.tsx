import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/insights";
import { renderInsightOg } from "@/features/insights/og-image";

export const dynamic = "force-static";
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return renderInsightOg(post);
}
