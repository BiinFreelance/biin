import { Tri } from "@/components/brand/tri";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow text-accent mb-6 flex items-center gap-3">
        <Tri className="size-3" />
        {eyebrow}
      </p>
      <h2 className="type-h2 text-fg font-normal">{title}</h2>
      {description && (
        <p className="type-lead text-muted mt-6">{description}</p>
      )}
    </div>
  );
}
