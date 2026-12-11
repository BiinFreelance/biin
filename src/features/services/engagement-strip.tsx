import { Container } from "@/components/ui/container";
import { HomeCta } from "@/features/home/cta";
import { engagementOptions } from "@/content/services";

export function EngagementStrip() {
  return (
    <section
      className="theme-dark section-y bg-bg text-fg"
      aria-labelledby="engagement-title"
    >
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-muted">Ways to work together</p>
            <h2
              id="engagement-title"
              className="type-h2 mt-5 max-w-2xl font-normal"
            >
              The right team for the right moment.
            </h2>
          </div>
          <p className="text-muted max-w-sm">
            Start with a defined challenge or build a longer working
            relationship. We shape the model around the work.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {engagementOptions.map((option) => (
            <article
              key={option.number}
              className="rounded-card border-line bg-surface min-h-60 border p-7 md:p-8"
            >
              <span className="eyebrow text-accent">
                {option.number} / Engagement
              </span>
              <h3 className="type-h3 mt-8">{option.title}</h3>
              <p className="text-muted mt-4 max-w-sm">{option.description}</p>
            </article>
          ))}
        </div>
        <div className="border-line mt-12 flex flex-wrap items-center justify-between gap-6 border-t pt-8">
          <p className="text-muted max-w-lg">
            Tell us what you are trying to change. We will help define the first
            useful step.
          </p>
          <HomeCta label="Talk about a project" />
        </div>
      </Container>
    </section>
  );
}
