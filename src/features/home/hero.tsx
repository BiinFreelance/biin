import { Logo } from "@/components/brand/logo";
import { StepLine } from "@/components/brand/step-line";
import { Tri } from "@/components/brand/tri";
import { Magnetic } from "@/components/motion/magnetic";
import { SplitHeading } from "@/components/motion/split-heading";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { homeCopy } from "@/content/home";
import styles from "./home.module.css";

export function HomeHero() {
  const { hero } = homeCopy;
  return (
    <section
      aria-label="Introduction"
      className="theme-light bg-bg text-fg relative min-h-svh overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="text-accent pointer-events-none absolute inset-x-0 top-[18%] flex justify-end overflow-hidden opacity-[.05]"
      >
        <Logo
          variant="secondary"
          className="w-[min(95vw,82rem)] translate-x-[12%]"
        />
      </div>
      <Container className="relative flex min-h-svh flex-col justify-between gap-10 pt-36 pb-7 md:pt-32 md:pb-10">
        <div className="my-auto max-w-6xl">
          <p className="eyebrow rounded-pill border-line bg-surface text-accent inline-flex items-center gap-3 border px-4 py-2">
            <span
              aria-hidden="true"
              className={`${styles.statusDot} bg-accent size-2 rounded-full`}
            />
            {hero.status}
          </p>
          <SplitHeading
            text={hero.title}
            className={`${styles.heroTitle} type-display mt-8 max-w-6xl [font-size:clamp(3.25rem,7.1vw,8.5rem)] font-bold`}
          />
          <div className="mt-7 flex flex-col gap-7 md:mt-9 md:flex-row md:items-end md:justify-between">
            <p className="type-lead text-muted max-w-xl">{hero.lead}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <ButtonLink href="/contact" size="lg" arrow>
                  Start a project
                </ButtonLink>
              </Magnetic>
              <ButtonLink href="/work" variant="outline" size="lg" arrow>
                See our work
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="shrink-0">
          <StepLine className="text-accent h-7 w-full" />
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-4">
            {hero.markers.map((marker, index) => (
              <span
                key={marker}
                className="eyebrow text-muted flex items-center gap-2"
              >
                <Tri className="text-accent size-2" />{" "}
                <span className="text-accent">0{index + 1}</span> {marker}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
