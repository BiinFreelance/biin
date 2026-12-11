import { ImageResponse } from "next/og";
import { Logo } from "@/components/brand/logo";
import { insightCoverPalette } from "@/content/insights";
import type { InsightPost } from "@/lib/insights";

export const insightOgSize = { width: 1200, height: 630 };
export function renderInsightOg(post: InsightPost) {
  const color = insightCoverPalette[post.category];
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        position: "relative",
        padding: 58,
        background: color.background,
        color: color.foreground,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: 22, letterSpacing: 4 }}>BIIN / INSIGHTS</span>
        <span style={{ width: 120, color: color.accent }}>
          <Logo />
        </span>
      </div>
      <span
        style={{
          position: "absolute",
          right: 35,
          bottom: 30,
          fontSize: 220,
          opacity: 0.22,
          color: color.accent,
        }}
      >
        {color.glyph}
      </span>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <span
          style={{
            color: color.accent,
            fontSize: 28,
            textTransform: "uppercase",
            letterSpacing: 3,
          }}
        >
          {post.category}
        </span>
        <div
          style={{
            fontSize: 59,
            fontWeight: 700,
            lineHeight: 1.12,
            maxWidth: 940,
            marginTop: 24,
          }}
        >
          {post.title}
        </div>
        <div
          style={{
            display: "flex",
            width: "100%",
            height: 12,
            marginTop: 48,
            background: `linear-gradient(90deg, ${color.accent} 0 28%, transparent 28% 34%, ${color.accent} 34% 66%, transparent 66% 72%, ${color.accent} 72%)`,
          }}
        />
      </div>
    </div>,
    insightOgSize,
  );
}
