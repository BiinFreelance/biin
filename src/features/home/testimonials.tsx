import { Container } from "@/components/ui/container";
import { homeCopy } from "@/content/home";
import { TestimonialsGate } from "./testimonials-gate";

export function HomeTestimonials() {
  return (
    <section className="theme-blush section-y bg-bg text-fg">
      <Container>
        <p className="eyebrow text-accent mb-8">
          {homeCopy.testimonials.eyebrow}
        </p>
        <h2 className="type-h2 mb-12 max-w-4xl font-normal">
          Good work sounds like this.
        </h2>
        <TestimonialsGate />
      </Container>
    </section>
  );
}
