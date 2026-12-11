export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const contact = {
  email: "hello@example.com",
  phone: "+00 000 000 0000",
  location: "Location to be confirmed",
} as const;
export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
] as const;
export const stats = [
  { label: "Projects", value: 25, suffix: "+" },
  { label: "Disciplines", value: 6, suffix: "" },
] as const;
export const clients = [
  "Placeholder client A",
  "Placeholder client B",
  "Placeholder client C",
] as const;
export const process = [
  {
    step: "01",
    title: "Discover",
    description: "Understand the brief and goals.",
  },
  { step: "02", title: "Design", description: "Shape a useful direction." },
  { step: "03", title: "Deliver", description: "Build, launch, and improve." },
] as const;
