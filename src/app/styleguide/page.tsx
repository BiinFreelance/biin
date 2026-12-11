import Link from "next/link";
import type { Metadata } from "next";
import { Logo } from "@/components/brand/logo";
import { StepLine } from "@/components/brand/step-line";
import { Tri } from "@/components/brand/tri";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Button, ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};
const themes = [
  "theme-light",
  "theme-blush",
  "theme-maroon",
  "theme-dark",
] as const;
const colors = [
  { name: "Maroon", value: "#741019" },
  { name: "Blush", value: "#F7E4DE" },
  { name: "Ink", value: "#141414" },
  { name: "Paper", value: "#F7F7F7" },
];

export default function StyleguidePage() {
  return (
    <main>
      <section className="theme-light bg-bg text-fg pt-12 pb-16">
        <Container>
          <Link href="/" className="text-sm underline">
            ← Back to site
          </Link>
          <div className="mt-12">
            <SectionHeading
              eyebrow="Living system"
              title="BIIN styleguide"
              description="The approved colors, type, marks, and components used across the site."
            />
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {colors.map((color) => (
              <div
                key={color.name}
                className="rounded-card border-line bg-surface border p-4"
              >
                <div
                  className="border-line h-24 rounded-2xl border"
                  style={{ backgroundColor: color.value }}
                />
                <p className="mt-4 font-semibold">{color.name}</p>
                <p className="text-muted text-sm">{color.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 space-y-4">
            <p className="eyebrow">Typography / Poppins</p>
            <p className="type-display font-bold">Display</p>
            <h1 className="type-h1 font-semibold">Heading one</h1>
            <h2 className="type-h2 font-normal">Heading two</h2>
            <h3 className="type-h3 font-semibold">Heading three</h3>
            <p className="type-lead">Lead copy for introduction and summary.</p>
          </div>
        </Container>
      </section>
      {themes.map((theme) => (
        <section key={theme} className={`${theme} section-y bg-bg text-fg`}>
          <Container>
            <p className="eyebrow text-muted mb-8">
              {theme.replace("theme-", "")} surface
            </p>
            <div className="flex flex-wrap items-start justify-between gap-10">
              <div>
                <Logo className="text-accent w-52" />
                <p className="text-muted mt-8 max-w-lg">
                  Semantic components adapt to the surrounding surface. The logo
                  keeps its original shape and spacing.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button arrow>Primary action</Button>
                <Button variant="outline" arrow>
                  Outline action
                </Button>
                <Button variant="ghost">Ghost action</Button>
                <ButtonLink href="/contact" size="lg" arrow>
                  Contact
                </ButtonLink>
              </div>
            </div>
            <StepLine className="text-accent my-12 h-8 w-full" />
            <div className="grid gap-5 md:grid-cols-2">
              <SpotlightCard>
                <Badge>Example badge</Badge>
                <h2 className="type-h3 mt-5">Surface card</h2>
                <p className="text-muted mt-3">
                  A card built only with semantic tokens.
                </p>
                <Tri className="text-accent mt-8 size-4" />
              </SpotlightCard>
              <div className="rounded-card bg-surface-2 p-8">
                <p className="eyebrow text-muted">Raised surface</p>
                <h2 className="type-h3 mt-5">A second level</h2>
                <p className="text-muted mt-3">
                  Contrast and hierarchy across every theme.
                </p>
              </div>
            </div>
          </Container>
        </section>
      ))}
    </main>
  );
}
