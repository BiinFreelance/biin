import { Container } from "@/components/ui/container";

export function PhasePlaceholder({ phase = 1 }: { phase?: number }) {
  return (
    <section className="theme-blush bg-bg text-fg py-16">
      <Container>
        <p className="eyebrow text-accent">In progress</p>
        <p className="type-h3 mt-3">Coming in Phase {phase}</p>
      </Container>
    </section>
  );
}
