export type Service = {
  slug: string;
  kind: string;
  title: string;
  summary: string;
  icon: string;
  deliverables: string[];
  faqs: { question: string; answer: string }[];
  engagementModels: string[];
};
export const services: Service[] = [
  {
    slug: "web-app-development",
    kind: "Development",
    title: "Web & App Development",
    summary: "Digital products built around real needs.",
    icon: "code-2",
    deliverables: ["Websites", "Applications", "Product engineering"],
    faqs: [
      {
        question: "What do you build?",
        answer: "Scope is defined together during discovery.",
      },
    ],
    engagementModels: ["Project", "Retainer"],
  },
  {
    slug: "cloud-devops",
    kind: "Infrastructure",
    title: "Cloud & DevOps",
    summary: "Reliable foundations for growing products.",
    icon: "cloud",
    deliverables: ["Cloud setup", "CI/CD", "Monitoring"],
    faqs: [
      {
        question: "Can you support an existing stack?",
        answer: "We can review the current infrastructure first.",
      },
    ],
    engagementModels: ["Project", "Retainer"],
  },
  {
    slug: "seo-content",
    kind: "Growth",
    title: "SEO & Content",
    summary: "Findable content with a clear purpose.",
    icon: "search",
    deliverables: ["Audit", "Content strategy", "Optimization"],
    faqs: [
      {
        question: "How is success measured?",
        answer: "We agree on relevant goals at kickoff.",
      },
    ],
    engagementModels: ["Project", "Retainer"],
  },
  {
    slug: "performance-marketing",
    kind: "Growth",
    title: "Performance Marketing",
    summary: "Campaigns designed to learn and improve.",
    icon: "chart-no-axes-combined",
    deliverables: ["Campaign setup", "Reporting", "Optimization"],
    faqs: [
      {
        question: "Which channels?",
        answer: "Channel selection follows the audience and goals.",
      },
    ],
    engagementModels: ["Retainer"],
  },
  {
    slug: "social-brand",
    kind: "Creative",
    title: "Social & Brand",
    summary: "A consistent voice across every touchpoint.",
    icon: "sparkles",
    deliverables: ["Brand direction", "Social strategy", "Creative assets"],
    faqs: [
      {
        question: "Can you work with our current brand?",
        answer: "Yes, after reviewing existing guidelines.",
      },
    ],
    engagementModels: ["Project", "Retainer"],
  },
  {
    slug: "ai-automation",
    kind: "Innovation",
    title: "AI & Automation",
    summary: "Useful automation for repetitive work.",
    icon: "bot",
    deliverables: ["Workflow audit", "Prototype", "Integration"],
    faqs: [
      {
        question: "Where do we start?",
        answer: "We identify one measurable use case.",
      },
    ],
    engagementModels: ["Project"],
  },
];
