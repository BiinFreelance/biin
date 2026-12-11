import { homeCopy } from "@/content/home";

export function TestimonialsFallback() {
  return (
    <div
      role="region"
      tabIndex={0}
      className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5"
      aria-label="Illustrative testimonial previews"
    >
      {homeCopy.testimonials.quotes.map((quote) => (
        <figure
          key={quote.name}
          className="rounded-card border-line bg-surface min-w-[min(85vw,50rem)] snap-center border p-7 md:p-12"
        >
          <blockquote className="text-[clamp(1.65rem,3vw,3rem)] leading-[1.2] font-normal tracking-[-0.035em]">
            “{quote.quote}”
          </blockquote>
          <figcaption className="border-line text-muted mt-9 border-t pt-5 text-sm">
            <strong className="text-fg block">{quote.name}</strong>
            {quote.role} · {quote.metric}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
