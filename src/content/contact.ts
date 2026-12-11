export const contactCopy = {
  eyebrow: "Start a conversation",
  title: "Tell us what you are building.",
  lead: "A few useful details help us bring the right people into the first conversation.",
  steps: ["About you", "Project", "Details"],
  ui: {
    step: "Step",
    of: "of",
    conversationTopic: "Conversation topic:",
    back: "Back",
    continue: "Continue",
    send: "Send message",
    sending: "Sending…",
    email: "Email",
    phone: "Phone",
    address: "Address",
    social: "Social",
    localTime: "Local time / Kochi",
    checkingHours: "Checking office hours…",
    placeholderLink: "(placeholder link)",
    honeypot: "Website",
  },
  errors: {
    name: "Enter your name (at least 2 characters).",
    email: "Enter a valid work email address.",
    interests: "Choose at least one service.",
    budget: "Choose a budget range.",
    message: "Tell us a little more (at least 20 characters).",
    timeline: "Choose a timeline.",
    summary: "Please correct the highlighted fields.",
    rateLimit:
      "Too many messages from this connection. Please try again in 15 minutes.",
    delivery: "We could not send your message just now. Please try again.",
  },
  fields: {
    name: "Your name",
    email: "Work email",
    company: "Company (optional)",
    interests: "What can we help with?",
    budget: "Indicative budget",
    message: "Tell us about your project",
    timeline: "When would you like to start?",
    source: "How did you hear about us? (optional)",
  },
  budgets: [
    { value: "under-5l", label: "< ₹5L" },
    { value: "5-15l", label: "₹5L–15L" },
    { value: "15-50l", label: "₹15L–50L" },
    { value: "50l-plus", label: "₹50L+" },
  ],
  timelines: [
    { value: "", label: "Choose a timeline" },
    { value: "asap", label: "As soon as possible" },
    { value: "1-3-months", label: "In 1–3 months" },
    { value: "3-6-months", label: "In 3–6 months" },
    { value: "flexible", label: "Flexible / exploring" },
  ],
  faq: {
    eyebrow: "Before we talk",
    title: "A few helpful answers.",
    items: [
      {
        question: "When will I hear back?",
        answer:
          "We aim to reply within one working day. If your note arrives outside office hours, we will pick it up on the next working day.",
      },
      {
        question: "Can we speak under an NDA?",
        answer:
          "Yes. Tell us in your message and we can arrange an NDA before you share sensitive project details.",
      },
      {
        question: "How do you price projects?",
        answer:
          "Pricing follows the scope, team and delivery model. The budget range helps us suggest a practical starting point; we will discuss a proposal together.",
      },
      {
        question: "Where is BIIN based?",
        answer:
          "Our studio is based in Kochi, Kerala, India. We can work with teams in other locations remotely.",
      },
    ],
  },
  side: {
    eyebrow: "A direct line",
    title: "Good conversations start here.",
    locationLabel: "Kochi, Kerala, India",
    hours: "Illustrative office hours · Mon–Fri, 9:00–18:00 IST",
    online: "We're online",
    offline: "We'll reply tomorrow",
    pendingDetails:
      "Contact details and social profiles are placeholders until confirmed.",
  },
  success: {
    title: "Message received.",
    reply: "We reply within one working day.",
    preview:
      "Local preview: no webhook is connected, so this submission was logged to the server console.",
    workLink: "Explore our work",
  },
} as const;
