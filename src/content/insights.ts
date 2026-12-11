import type { InsightCategory } from "@/lib/insights";

export const insightCoverPalette: Record<
  InsightCategory,
  { background: string; foreground: string; accent: string; glyph: string }
> = {
  Engineering: {
    background: "#141414",
    foreground: "#ffffff",
    accent: "#f7e4de",
    glyph: "E",
  },
  Cloud: {
    background: "#505050",
    foreground: "#ffffff",
    accent: "#f7e4de",
    glyph: "C",
  },
  SEO: {
    background: "#f7e4de",
    foreground: "#141414",
    accent: "#741019",
    glyph: "S",
  },
  Performance: {
    background: "#741019",
    foreground: "#ffffff",
    accent: "#f7e4de",
    glyph: "P",
  },
  "Brand & Social": {
    background: "#aa3447",
    foreground: "#ffffff",
    accent: "#f7e4de",
    glyph: "B",
  },
  AI: {
    background: "#141414",
    foreground: "#ffffff",
    accent: "#d68b94",
    glyph: "A",
  },
};
