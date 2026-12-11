import { Tri } from "@/components/brand/tri";
import { Container } from "@/components/ui/container";
import { homeCopy } from "@/content/home";
import { ProcessLine } from "./process-line";

export function HomeProcess() {
  const { process } = homeCopy;
  return (
    <section className="theme-light section-y bg-bg text-fg">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow text-accent mb-6 flex items-center gap-3">
            <Tri className="size-3" />
            {process.eyebrow}
          </p>
          <h2 className="type-h2 max-w-xl font-normal">{process.title}</h2>
        </div>
        <div className="relative pl-10">
          <ProcessLine />
          <ol className="border-line border-t">
            {process.steps.map((step) => (
              <li
                key={step.number}
                className="group border-line grid grid-cols-[3.5rem_1fr] gap-5 border-b py-8 transition-transform duration-300 hover:translate-x-2 motion-reduce:transform-none md:grid-cols-[5rem_1fr] md:py-12"
              >
                <span className="eyebrow text-accent pt-2">{step.number}</span>
                <div>
                  <h3 className="type-h3 font-semibold">{step.title}</h3>
                  <p className="text-muted mt-3 max-w-md">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
