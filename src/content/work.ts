export type CaseStat = { value: number; suffix?: string; label: string };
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
  scope: string;
  stats: [CaseStat, CaseStat, CaseStat];
  quote: string;
};

// Illustrative concept studies. Replace copy, figures and quotes with approved client material before claiming real outcomes.
export const work: CaseStudy[] = [
  {
    slug: "northstar-platform",
    client: "Northstar",
    tags: ["Web App", "Product", "Development"],
    year: 2026,
    result: "A clearer route from idea to launch.",
    challenge:
      "A growing product needed a simpler way to bring its many journeys together. The concept begins with that moment of friction: too many paths, not enough clarity.",
    approach:
      "We mapped the core journeys, reduced the interface to repeatable patterns, and shaped a build plan around the moments that matter most to users.",
    outcome:
      "The proposed platform gives the team a coherent foundation for the next release, with room to learn and improve after launch.",
    cover: "linear-gradient(135deg, #741019, #d68b94)",
    scope: "Product strategy · Web app · Design system",
    stats: [
      { value: 3, label: "Core journeys mapped" },
      { value: 1, label: "Shared product language" },
      { value: 4, label: "Release stages proposed" },
    ],
    quote:
      "The strongest product direction is the one everyone can understand and build on.",
  },
  {
    slug: "atelier-growth",
    client: "Atelier",
    tags: ["SEO", "Content", "Brand"],
    year: 2026,
    result: "A search strategy with a distinct voice.",
    challenge:
      "The concept brand had useful expertise, but its content did not connect that expertise to the questions its audience was asking.",
    approach:
      "We organized search intent into focused themes, paired technical improvements with an editorial calendar, and gave each page a clear job to do.",
    outcome:
      "A connected content system makes the brand easier to discover and its point of view easier to recognize.",
    cover: "linear-gradient(135deg, #141414, #741019)",
    scope: "Search strategy · Editorial · Brand voice",
    stats: [
      { value: 4, label: "Content themes outlined" },
      { value: 1, label: "Connected editorial system" },
      { value: 3, label: "Audience journeys considered" },
    ],
    quote:
      "Useful content should sound like the brand and answer a real question.",
  },
  {
    slug: "kinetic-commerce",
    client: "Kinetic",
    tags: ["Brand", "Commerce", "Performance"],
    year: 2025,
    result: "A more deliberate path to purchase.",
    challenge:
      "An energetic commerce idea needed a story that could carry through discovery, evaluation, and checkout without losing momentum.",
    approach:
      "We connected the brand system to the shopping journey, then designed campaign and product touchpoints around clear reasons to act.",
    outcome:
      "The concept joins brand expression and performance thinking into one consistent customer experience.",
    cover: "linear-gradient(135deg, #f7e4de, #741019)",
    scope: "Brand · Commerce · Campaign planning",
    stats: [
      { value: 3, label: "Journey stages aligned" },
      { value: 1, label: "Consistent brand system" },
      { value: 4, label: "Campaign touchpoints planned" },
    ],
    quote:
      "A memorable storefront gives people a reason to stay as well as a reason to buy.",
  },
  {
    slug: "openfield-automation",
    client: "Openfield",
    tags: ["Cloud", "AI", "Automation"],
    year: 2025,
    result: "A practical blueprint for less busywork.",
    challenge:
      "A concept operations team was spending time moving information between tools instead of acting on it.",
    approach:
      "We selected one repeatable workflow, defined human review points, and designed a small automation that could fit the existing stack.",
    outcome:
      "The proposed workflow reduces handoffs while keeping the team in control of decisions that need judgment.",
    cover: "linear-gradient(135deg, #505050, #f7e4de)",
    scope: "Workflow design · Cloud · Automation",
    stats: [
      { value: 1, label: "Workflow prioritized" },
      { value: 3, label: "Review points designed" },
      { value: 2, label: "Systems connected in concept" },
    ],
    quote:
      "Automation works best when the team knows exactly where people remain in control.",
  },
];

export const workFilters = [
  "All",
  "Web App",
  "SEO",
  "Cloud",
  "Brand",
  "Performance",
  "AI",
] as const;
