import { homeCopy } from "@/content/home";

export function TestimonialsFallback() {
  return (
    <div
      className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5"
      aria-label="Illustrative testimonial previews"
    >
      {homeCopy.testimonials.quotes.map((quote) => (
        <figure
          key={quote.name}
          className="rounded-card border-line bg-surface min-w-[min(85vw,50rem)] snap-center border p-7 md:p-12"
        >
          <blockquote className="type-h3 font-normal">
            “{quote.quote}”
          </blockquote>
          <figcaption className="border-line text-muted mt-9 border-t pt-5 text-sm">
            <strong className="text-fg">{quote.name}</strong> · {quote.role} ·{" "}
            {quote.metric}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
