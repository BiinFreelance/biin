import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { z } from "zod";
import { editorialTeam } from "@/content/team";

export const categories = [
  "Engineering",
  "Cloud",
  "SEO",
  "Performance",
  "Brand & Social",
  "AI",
] as const;
export type InsightCategory = (typeof categories)[number];
const authorIds = Object.keys(editorialTeam) as [
  keyof typeof editorialTeam,
  ...(keyof typeof editorialTeam)[],
];
const schema = z
  .object({
    title: z.string().min(8),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    excerpt: z.string().min(20).max(160),
    category: z.enum(categories),
    tags: z.array(z.string().min(2)).min(1),
    author: z.enum(authorIds),
    publishedAt: z.preprocess(
      (value) =>
        value instanceof Date ? value.toISOString().slice(0, 10) : value,
      z.iso.date(),
    ),
    updatedAt: z.preprocess(
      (value) =>
        value instanceof Date ? value.toISOString().slice(0, 10) : value,
      z.iso.date().optional(),
    ),
    cover: z.string().startsWith("/").optional(),
    coverAlt: z.string().min(8).optional(),
    featured: z.boolean(),
    draft: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (data.cover && !data.coverAlt)
      ctx.addIssue({
        code: "custom",
        path: ["coverAlt"],
        message: "coverAlt is required when cover is set",
      });
    if (data.updatedAt && data.updatedAt < data.publishedAt)
      ctx.addIssue({
        code: "custom",
        path: ["updatedAt"],
        message: "updatedAt must not precede publishedAt",
      });
  });

export type InsightPost = z.infer<typeof schema> & {
  body: string;
  minutes: number;
  authorInfo: (typeof editorialTeam)[keyof typeof editorialTeam];
  headings: { depth: 2 | 3; title: string; id: string }[];
};
export type InsightSummary = Pick<
  InsightPost,
  | "title"
  | "slug"
  | "excerpt"
  | "category"
  | "tags"
  | "authorInfo"
  | "publishedAt"
  | "minutes"
  | "cover"
  | "coverAlt"
>;
export function toInsightSummary(post: InsightPost): InsightSummary {
  const {
    title,
    slug,
    excerpt,
    category,
    tags,
    authorInfo,
    publishedAt,
    minutes,
    cover,
    coverAlt,
  } = post;
  return {
    title,
    slug,
    excerpt,
    category,
    tags,
    authorInfo,
    publishedAt,
    minutes,
    cover,
    coverAlt,
  };
}
const directory = path.join(process.cwd(), "content", "insights");
function headingId(value: string) {
  return value
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9 -]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}
function loadPosts(): InsightPost[] {
  const files = fs
    .readdirSync(directory)
    .filter((name) => name.endsWith(".mdx"));
  const slugs = new Set<string>();
  const posts = files.map((file) => {
    const { data, content } = matter(
      fs.readFileSync(path.join(directory, file), "utf8"),
    );
    const result = schema.safeParse(data);
    if (!result.success)
      throw new Error(
        `Invalid insight frontmatter in ${file}: ${z.prettifyError(result.error)}`,
      );
    const meta = result.data;
    if (`${meta.slug}.mdx` !== file)
      throw new Error(`Insight slug in ${file} must match its filename`);
    if (slugs.has(meta.slug))
      throw new Error(`Duplicate insight slug: ${meta.slug}`);
    slugs.add(meta.slug);
    const headings = [...content.matchAll(/^(#{2,3})\s+(.+)$/gm)].map(
      (match) => ({
        depth: match[1]!.length as 2 | 3,
        title: match[2]!.replace(/[*_`]/g, ""),
        id: headingId(match[2]!),
      }),
    );
    return {
      ...meta,
      body: content,
      minutes: Math.max(1, Math.ceil(readingTime(content).minutes)),
      authorInfo: editorialTeam[meta.author],
      headings,
    };
  });
  if (posts.filter((post) => post.featured && !post.draft).length !== 1)
    throw new Error("Exactly one published insight must be featured");
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
const all = loadPosts();
function visible() {
  return all.filter(
    (post) => process.env.NODE_ENV !== "production" || !post.draft,
  );
}
export function getAllPosts() {
  return visible();
}
export function getPost(slug: string) {
  return visible().find((post) => post.slug === slug);
}
export function getFeatured() {
  return visible().find((post) => post.featured);
}
export function getByCategory(category: InsightCategory) {
  return visible().filter((post) => post.category === category);
}
export function getRelated(post: InsightPost, n = 3) {
  return visible()
    .filter((item) => item.slug !== post.slug)
    .sort(
      (a, b) =>
        Number(b.category === post.category) -
          Number(a.category === post.category) ||
        b.publishedAt.localeCompare(a.publishedAt),
    )
    .slice(0, n);
}
export function getAdjacent(slug: string) {
  const posts = visible();
  const index = posts.findIndex((post) => post.slug === slug);
  return {
    previous: posts[index + 1],
    next: index > 0 ? posts[index - 1] : undefined,
  };
}
