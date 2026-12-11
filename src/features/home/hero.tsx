import { StepLine } from "@/components/brand/step-line";
import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { homeCopy } from "@/content/home";
import { BrandEngineFallback } from "./brand-engine-fallback";
import { BrandEngineGate } from "./brand-engine-gate";
import { HeroHeadline } from "./hero-headline";
import { TriangleFieldGate } from "./triangle-field-gate";
import styles from "./construction.module.css";

export function HomeHero() {
  const { hero } = homeCopy;
  return (
    <section
      aria-label="Introduction"
      className="theme-light bg-bg text-fg relative min-h-svh overflow-hidden"
    >
      <TriangleFieldGate />
      <Container
        className={`${styles.heroContainer} relative flex min-h-svh flex-col justify-between gap-4 pt-30 pb-5 lg:pt-27 lg:pb-6`}
      >
        <div className="grid flex-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="relative z-10 lg:col-span-7">
            <p className="eyebrow rounded-pill border-line bg-surface text-accent inline-flex items-center gap-3 border px-4 py-2">
              <span
                aria-hidden="true"
                className="bg-accent size-2 rounded-full motion-safe:animate-pulse"
              />
              {hero.status}
            </p>
            <div className="mt-7">
              <HeroHeadline lines={hero.lines} />
            </div>
            <p className="type-lead text-muted mt-7 max-w-[48ch]">
              {hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <ButtonLink href="/contact" size="lg" arrow>
                  Start a project
                </ButtonLink>
              </Magnetic>
              <ButtonLink href="/work" variant="outline" size="lg" arrow>
                See our work
              </ButtonLink>
            </div>
            <div className="mt-7 flex items-center gap-4">
              <div aria-hidden="true" className="flex -space-x-2">
                {["N", "A", "K", "O"].map((letter) => (
                  <span
                    key={letter}
                    className="border-bg bg-surface-2 text-accent grid size-9 place-items-center rounded-full border-2 text-xs font-bold"
                  >
                    {letter}
                  </span>
                ))}
              </div>
              <p className="text-muted max-w-xs text-xs">
                <span className="text-fg font-semibold">{hero.proof}</span>
                <br />
                Illustrative proof — replace before launch
              </p>
            </div>
          </div>
          <div className="relative z-0 lg:col-span-5">
            <BrandEngineGate fallback={<BrandEngineFallback />} />
          </div>
        </div>
        <div className="relative z-10 flex items-end justify-between gap-4">
          <span className={`${styles.scrollCue} eyebrow text-accent`}>
            Scroll to explore
          </span>
          <span className="eyebrow text-muted hidden md:block">
            Built on the baseline / 2027
          </span>
        </div>
        <StepLine
          className={`${styles.endLine} text-accent relative z-10 h-7 w-full`}
        />
      </Container>
    </section>
  );
}
