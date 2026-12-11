import { StepLine } from "@/components/brand/step-line";
import { Tri } from "@/components/brand/tri";
import { SplitHeading } from "@/components/motion/split-heading";
import { Container } from "@/components/ui/container";

export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="theme-light bg-bg text-fg pt-48 pb-16 md:pt-56">
      <Container>
        <p className="eyebrow text-accent mb-8 flex items-center gap-3">
          <Tri className="size-3" />
          {eyebrow}
        </p>
        <SplitHeading
          text={title}
          className="type-h1 max-w-5xl font-semibold"
        />
        <p className="type-lead text-muted mt-8 max-w-2xl">{lead}</p>
        <StepLine className="text-accent mt-20 h-8 w-full" />
      </Container>
    </section>
  );
}
