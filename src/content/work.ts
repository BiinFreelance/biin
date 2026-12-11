export type CaseStudy = {
  slug: string;
  client: string;
  tags: string[];
  year: number;
  result: string;
  challenge: string;
  approach: string;
  outcome: string;
  cover: string;
};
// Fictional examples remain unpublished placeholders until real client approval.
export const work: CaseStudy[] = [
  {
    slug: "northstar-platform",
    client: "Northstar",
    tags: ["Product", "Development"],
    year: 2026,
    result: "Example result",
    challenge: "Example challenge",
    approach: "Example approach",
    outcome: "Example outcome",
    cover: "linear-gradient(135deg, #741019, #d68b94)",
  },
  {
    slug: "atelier-growth",
    client: "Atelier",
    tags: ["SEO", "Content"],
    year: 2026,
    result: "Example result",
    challenge: "Example challenge",
    approach: "Example approach",
    outcome: "Example outcome",
    cover: "linear-gradient(135deg, #141414, #741019)",
  },
  {
    slug: "kinetic-commerce",
    client: "Kinetic",
    tags: ["Commerce", "Performance"],
    year: 2025,
    result: "Example result",
    challenge: "Example challenge",
    approach: "Example approach",
    outcome: "Example outcome",
    cover: "linear-gradient(135deg, #f7e4de, #741019)",
  },
  {
    slug: "openfield-automation",
    client: "Openfield",
    tags: ["AI", "Automation"],
    year: 2025,
    result: "Example result",
    challenge: "Example challenge",
    approach: "Example approach",
    outcome: "Example outcome",
    cover: "linear-gradient(135deg, #505050, #f7e4de)",
  },
];
