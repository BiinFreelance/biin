// Phase 1 editorial copy. Client and work names below are illustrative until approved.
export const homeCopy = {
  hero: {
    status: "Booking projects for 2027",
    title: "We engineer brands that grow.",
    lead: "Strategy, technology, and creative thinking built to move your business forward.",
    markers: ["Development", "Growth", "Brand", "Automation"],
  },
  clients: {
    eyebrow: "Selected names / illustrative",
    names: ["Northstar", "Atelier", "Kinetic", "Openfield"],
  },
  services: {
    eyebrow: "What we make possible",
    title: "One team. Many ways forward.",
    lead: "From the first idea to the next release, we connect the disciplines that help good businesses grow.",
  },
  work: {
    eyebrow: "Selected work / concept studies",
    title: "Ideas in motion.",
    lead: "A preview of the stories this space will tell. These examples are illustrative until real projects are approved.",
  },
  process: {
    eyebrow: "How we work",
    title: "A clear path from ambition to impact.",
    steps: [
      {
        number: "01",
        title: "Discover",
        description:
          "Understand the people, problem, and opportunity before making a move.",
      },
      {
        number: "02",
        title: "Define",
        description:
          "Turn insight into a focused plan with meaningful measures of success.",
      },
      {
        number: "03",
        title: "Build",
        description:
          "Bring design, engineering, and growth expertise into one delivery rhythm.",
      },
      {
        number: "04",
        title: "Evolve",
        description:
          "Learn from what launches and keep improving what matters.",
      },
    ],
  },
  stats: {
    eyebrow: "Built to connect",
    title: "Different skills. One direction.",
    items: [
      { value: 6, suffix: "", label: "connected capabilities" },
      { value: 4, suffix: "", label: "clear process stages" },
      { value: 1, suffix: "", label: "integrated team" },
      { value: 12, suffix: "", label: "month outlook" },
    ],
  },
  cta: {
    eyebrow: "Your next chapter",
    title: "Tell us where you want to be in twelve months.",
    lead: "Bring us the goal, the obstacle, or the big unfinished idea. We will find the right starting point together.",
  },
} as const;
