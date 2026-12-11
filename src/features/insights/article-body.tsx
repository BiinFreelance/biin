import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkUnwrapImages from "remark-unwrap-images";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import { CodeBlock, LiteYouTube, MdxImage } from "./article-interactions";
import styles from "./article.module.css";

function Callout({
  type = "note",
  children,
}: {
  type?: "tip" | "note" | "warning";
  children: React.ReactNode;
}) {
  return (
    <aside className="bg-surface-2 border-accent my-8 rounded-r-2xl border-l-4 p-6">
      <strong className="text-accent text-xs tracking-widest uppercase">
        {type}
      </strong>
      <div className="mt-2">{children}</div>
    </aside>
  );
}
function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="theme-maroon bg-bg text-fg my-8 rounded-2xl p-8">
      <strong className="type-h2 block">{value}</strong>
      <span className="text-muted">{label}</span>
    </div>
  );
}
function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <div>
      <MdxImage src={src} alt={alt} />
      {caption && <p className="text-muted -mt-6 mb-8 text-sm">{caption}</p>}
    </div>
  );
}
function CTA({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-blush bg-bg text-fg my-8 rounded-2xl p-8">
      <p className="type-h3 font-semibold">{children}</p>
      <Link
        href="/contact?topic=insights"
        className="text-accent mt-5 inline-block underline"
      >
        Talk to BIIN ↗
      </Link>
    </div>
  );
}

export function ArticleBody({ source }: { source: string }) {
  return (
    <div
      className={`${styles.prose} max-w-[68ch] min-w-0 text-[1.125rem] leading-[1.75]`}
    >
      <MDXRemote
        source={source}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm, remarkUnwrapImages],
            rehypePlugins: [
              rehypeSlug,
              [rehypeAutolinkHeadings, { behavior: "wrap" }],
              [
                rehypePrettyCode,
                { theme: "github-dark", keepBackground: false },
              ],
            ],
          },
        }}
        components={{
          Callout,
          Stat,
          Figure,
          YouTube: LiteYouTube,
          CTA,
          img: MdxImage,
          pre: CodeBlock,
        }}
      />
    </div>
  );
}
