import { StepLine } from "@/components/brand/step-line";
import { Tri } from "@/components/brand/tri";
import Image from "next/image";
import { insightCoverPalette } from "@/content/insights";
import type { InsightCategory, InsightPost } from "@/lib/insights";

const themes: Record<InsightCategory, string> = {
  Engineering: "theme-dark",
  Cloud: "theme-ink600",
  SEO: "theme-blush",
  Performance: "theme-maroon",
  "Brand & Social": "theme-maroon500",
  AI: "theme-ai",
};

export function InsightCover({
  post,
  className = "",
  priority = false,
}: {
  post: Pick<InsightPost, "category" | "cover" | "coverAlt">;
  className?: string;
  priority?: boolean;
}) {
  if (post.cover) {
    return (
      <div className={`relative block overflow-hidden ${className}`}>
        <Image
          src={post.cover}
          alt={post.coverAlt ?? ""}
          fill
          priority={priority}
          sizes="(max-width: 768px) 90vw, 60vw"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`${post.category} editorial cover`}
      className={`${themes[post.category]} bg-bg text-fg relative flex aspect-video h-full w-full flex-col justify-between overflow-hidden p-6 md:p-9 ${className}`}
    >
      <div className="relative z-10 flex items-start justify-between">
        <span className="eyebrow">BIIN / Insights</span>
        <Tri className="text-accent size-6" />
      </div>
      <div
        className="text-accent absolute -right-5 -bottom-14 text-[11rem] leading-none font-semibold opacity-35 md:text-[16rem]"
        aria-hidden="true"
      >
        {insightCoverPalette[post.category].glyph}
      </div>
      <div className="relative z-10">
        <span className="type-h3 font-semibold">{post.category}</span>
        <StepLine className="text-accent mt-4 h-6 w-full" />
      </div>
    </div>
  );
}
