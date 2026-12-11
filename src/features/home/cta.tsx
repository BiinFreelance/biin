import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { homeCopy } from "@/content/home";
import { contact } from "@/content/site";

export function HomeCta() {
  const { cta } = homeCopy;
  return (
    <section className="theme-blush section-y bg-bg text-fg">
      <Container>
        <p className="eyebrow text-accent mb-8">{cta.eyebrow}</p>
        <h2 className="type-h2 max-w-6xl font-normal">{cta.title}</h2>
        <div className="border-line mt-10 flex flex-col justify-between gap-8 border-t pt-8 md:flex-row md:items-end">
          <p className="type-lead text-muted max-w-2xl">{cta.lead}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Magnetic>
              <ButtonLink href="/contact" size="lg" arrow>
                Start a project
              </ButtonLink>
            </Magnetic>
            <a
              href={`mailto:${contact.email}`}
              className="text-accent text-sm font-semibold underline underline-offset-4"
            >
              {contact.email}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
