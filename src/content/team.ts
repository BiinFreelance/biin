// Placeholder editorial profiles; replace with approved BIIN team details.
export const editorialTeam = {
  maya: {
    id: "maya",
    name: "Maya Nair",
    role: "Engineering lead",
    bio: "Builds practical digital products and writes about the decisions behind them.",
    initials: "MN",
    linkedin: "https://www.linkedin.com/",
  },
  arjun: {
    id: "arjun",
    name: "Arjun Menon",
    role: "Growth strategist",
    bio: "Connects search, measurement, and creative work to business outcomes.",
    initials: "AM",
    linkedin: "https://www.linkedin.com/",
  },
  leena: {
    id: "leena",
    name: "Leena Thomas",
    role: "Brand director",
    bio: "Shapes identities and stories that make complex ideas easier to remember.",
    initials: "LT",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

export type EditorialAuthor =
  (typeof editorialTeam)[keyof typeof editorialTeam];

export type TeamMember = { name: string; role: string; bio: string };
export const team: TeamMember[] = [];
