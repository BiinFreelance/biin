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
      {
        question: "Can you improve an existing product?",
        answer:
          "Yes. We begin with the current experience and technical constraints, then agree on a practical improvement plan.",
      },
      {
        question: "How is the work handed over?",
        answer:
          "We plan documentation, access and a clear handover as part of delivery.",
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
      {
        question: "Do we need to migrate everything?",
        answer:
          "No. We prioritize the changes that address the most important reliability or delivery gaps.",
      },
      {
        question: "How do we measure improvement?",
        answer:
          "We agree on useful signals such as deployment health, availability and response time before making changes.",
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
      {
        question: "Is the work only about rankings?",
        answer:
          "No. The content should answer real questions and help visitors take a useful next step.",
      },
      {
        question: "Can you work with existing content?",
        answer: "Yes. An audit shows what to keep, improve, combine or create.",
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
      {
        question: "How do you decide on a budget?",
        answer:
          "We start with a testable plan and review spend against the agreed objectives.",
      },
      {
        question: "What does reporting include?",
        answer:
          "Reporting focuses on the measures that explain progress and guide the next decision.",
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
      {
        question: "Do we need to be on every social platform?",
        answer:
          "No. We focus on the channels your audience uses and your team can sustain.",
      },
      {
        question: "What can the team reuse?",
        answer:
          "We aim to leave you with clear guidance and adaptable creative formats.",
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
      {
        question: "Will people stay in control?",
        answer:
          "Yes. We define review points and escalation paths for workflows that need human judgement.",
      },
      {
        question: "Can it connect to existing tools?",
        answer:
          "Integration possibilities are assessed during discovery, including data access and security needs.",
      },
    ],
    engagementModels: ["Project"],
  },
];

export type ServiceKind = "all" | "technology" | "marketing";

type ServiceDetail = {
  category: Exclude<ServiceKind, "all">;
  overview: string;
  included: { title: string; description: string }[];
  tools: string[];
  relatedTags: string[];
};

// These describe the scope of a potential engagement, not claims about past work.
export const serviceDetails: Record<string, ServiceDetail> = {
  "web-app-development": {
    category: "technology",
    overview:
      "From a focused marketing site to a complex product, we connect user needs with maintainable engineering. Discovery, design and delivery stay in one conversation so each release has a clear purpose.",
    included: [
      {
        title: "Websites",
        description:
          "Accessible, responsive experiences built around your content and conversion goals.",
      },
      {
        title: "Applications",
        description:
          "Useful product interfaces and the APIs that support them.",
      },
      {
        title: "Product engineering",
        description:
          "Technical planning, implementation and iteration after launch.",
      },
    ],
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "API integration",
      "Accessibility",
      "Analytics",
    ],
    relatedTags: ["Development", "Product", "Commerce"],
  },
  "cloud-devops": {
    category: "technology",
    overview:
      "A dependable platform gives teams room to move. We review the current setup, improve the path from code to production, and make reliability visible with practical monitoring.",
    included: [
      {
        title: "Cloud setup",
        description:
          "Infrastructure planned for security, clarity and future growth.",
      },
      {
        title: "CI/CD",
        description: "Repeatable build, test and deployment workflows.",
      },
      {
        title: "Monitoring",
        description: "Signals and response plans for the services that matter.",
      },
    ],
    tools: [
      "Cloud infrastructure",
      "CI/CD",
      "Containers",
      "Observability",
      "Security reviews",
      "Automation",
    ],
    relatedTags: ["Development", "Automation"],
  },
  "seo-content": {
    category: "marketing",
    overview:
      "Search visibility starts with understanding what people need. We pair technical discovery with a content plan that makes useful answers easier to find and easier to act on.",
    included: [
      {
        title: "Audit",
        description:
          "A clear view of technical barriers, content gaps and opportunities.",
      },
      {
        title: "Content strategy",
        description:
          "Topics and journeys shaped by audience intent and business priorities.",
      },
      {
        title: "Optimization",
        description:
          "On-page improvements, measurement and ongoing refinement.",
      },
    ],
    tools: [
      "Technical SEO",
      "Search Console",
      "Content briefs",
      "Structured data",
      "Analytics",
      "Reporting",
    ],
    relatedTags: ["SEO", "Content", "Commerce"],
  },
  "performance-marketing": {
    category: "marketing",
    overview:
      "Campaigns work harder when every decision has a reason. We plan channels, launch focused tests and use clear reporting to learn what deserves more investment.",
    included: [
      {
        title: "Campaign setup",
        description:
          "Audience, creative and tracking foundations before launch.",
      },
      {
        title: "Reporting",
        description: "Readable performance views tied to the agreed goals.",
      },
      {
        title: "Optimization",
        description:
          "Regular experiments across messaging, spend and landing pages.",
      },
    ],
    tools: [
      "Paid search",
      "Paid social",
      "Conversion tracking",
      "Landing pages",
      "Experimentation",
      "Reporting",
    ],
    relatedTags: ["Performance", "Commerce", "SEO"],
  },
  "social-brand": {
    category: "marketing",
    overview:
      "A recognizable brand is built through repeated, consistent choices. We shape the voice, plan the channels and create a system that can keep up with everyday publishing.",
    included: [
      {
        title: "Brand direction",
        description: "Positioning and visual guidance that teams can use.",
      },
      {
        title: "Social strategy",
        description:
          "A channel plan grounded in audience behaviour and business goals.",
      },
      {
        title: "Creative assets",
        description:
          "Flexible content formats for campaigns and ongoing communication.",
      },
    ],
    tools: [
      "Brand systems",
      "Content planning",
      "Social channels",
      "Creative production",
      "Community insights",
      "Analytics",
    ],
    relatedTags: ["Content", "Commerce"],
  },
  "ai-automation": {
    category: "technology",
    overview:
      "Good automation removes friction from a real workflow. We identify a useful first case, prototype it with the people who use it, and connect it to the systems already in place.",
    included: [
      {
        title: "Workflow audit",
        description:
          "Find repetitive steps with a clear cost and measurable opportunity.",
      },
      {
        title: "Prototype",
        description:
          "Test a focused solution before committing to a wider rollout.",
      },
      {
        title: "Integration",
        description:
          "Connect the workflow to existing tools with sensible oversight.",
      },
    ],
    tools: [
      "Workflow design",
      "APIs",
      "AI evaluation",
      "Human review",
      "Automation",
      "Monitoring",
    ],
    relatedTags: ["AI", "Automation", "Development"],
  },
};

export const deliverySteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Define the problem, audience and measures of success together.",
  },
  {
    number: "02",
    title: "Plan",
    description: "Agree on a focused scope, priorities and delivery rhythm.",
  },
  {
    number: "03",
    title: "Make",
    description: "Build, review and improve the work in short feedback loops.",
  },
  {
    number: "04",
    title: "Evolve",
    description: "Launch with a clear handover, then learn from real signals.",
  },
] as const;

export const engagementOptions = [
  {
    number: "01",
    title: "Project",
    description:
      "A defined outcome, scope and timeline for a specific challenge.",
  },
  {
    number: "02",
    title: "Retainer",
    description:
      "Ongoing expertise to improve and extend what is already in motion.",
  },
  {
    number: "03",
    title: "Dedicated team",
    description:
      "A closer working rhythm for ambitious, multi-disciplinary work.",
  },
] as const;
