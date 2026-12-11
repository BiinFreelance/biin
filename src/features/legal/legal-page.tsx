import Link from "next/link";
import { Container } from "@/components/ui/container";
import { legalCopy } from "@/content/legal";

type LegalDocument = typeof legalCopy.privacy | typeof legalCopy.terms;

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <article className="theme-light bg-bg text-fg min-h-svh pt-40 pb-28 md:pt-52">
      <Container>
        <div className="max-w-3xl">
          <p className="eyebrow text-accent">{document.eyebrow}</p>
          <h1 className="type-h1 mt-6 font-semibold">{document.title}</h1>
          <p className="type-lead text-muted mt-7">{document.intro}</p>
          <p className="border-line bg-surface-2 text-accent rounded-pill mt-8 w-fit border px-5 py-3 text-sm font-semibold">
            {legalCopy.status}
          </p>
          <div className="border-line mt-16 border-t">
            {document.sections.map((section, index) => (
              <section
                key={section.title}
                className="border-line grid gap-5 border-b py-10 md:grid-cols-[4rem_1fr] md:gap-10"
              >
                <span className="eyebrow text-accent pt-2">0{index + 1}</span>
                <div>
                  <h2 className="type-h3">{section.title}</h2>
                  <div className="text-muted mt-5 space-y-4 leading-8">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </div>
          <Link
            href="/contact"
            className="text-accent mt-12 inline-block font-semibold underline underline-offset-4"
          >
            {legalCopy.contactLabel} ↗
          </Link>
        </div>
      </Container>
    </article>
  );
}
