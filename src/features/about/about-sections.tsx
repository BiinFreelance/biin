import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Marquee } from "@/components/motion/marquee";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Tri } from "@/components/brand/tri";
import { HomeStats } from "@/features/home/stats";
import { aboutCopy } from "@/content/about";
import { AboutTimeline } from "./timeline";
import styles from "./about.module.css";

function Manifesto() {
  return (
    <section
      className="theme-light section-y bg-bg text-fg"
      aria-labelledby="manifesto-title"
    >
      <Container>
        <p className="eyebrow text-accent mb-10">
          {aboutCopy.manifesto.eyebrow}
        </p>
        <h2 id="manifesto-title" className="type-h3 mb-8 font-normal">
          {aboutCopy.manifesto.title}
        </h2>
        <p className="max-w-6xl text-[clamp(2rem,5vw,5.5rem)] leading-[1.16] font-medium tracking-[-.055em]">
          {aboutCopy.manifesto.text.split(" ").map((word, index) => (
            <Fragment key={index}>
              <span className={styles.manifestoWord}>{word}</span>{" "}
            </Fragment>
          ))}
        </p>
      </Container>
    </section>
  );
}

function Values() {
  return (
    <section
      className="theme-light section-y bg-bg text-fg"
      aria-labelledby="values-title"
    >
      <Container>
        <p className="eyebrow text-accent mb-6">{aboutCopy.values.eyebrow}</p>
        <h2 id="values-title" className="type-h2 max-w-3xl">
          {aboutCopy.values.title}
        </h2>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {aboutCopy.values.items.map((item, index) => (
            <SpotlightCard
              key={item.title}
              className="border-line flex min-h-80 flex-col justify-between border"
            >
              <span className="eyebrow text-accent">0{index + 1} / 03</span>
              <div>
                <h3 className="type-h3">{item.title}</h3>
                <p className="text-muted mt-5 max-w-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Team() {
  return (
    <section
      className="theme-light section-y bg-bg text-fg"
      aria-labelledby="team-title"
    >
      <Container>
        <p className="eyebrow text-accent mb-6">{aboutCopy.team.eyebrow}</p>
        <h2 id="team-title" className="type-h2 max-w-4xl">
          {aboutCopy.team.title}
        </h2>
        <p className="text-muted mt-6 max-w-2xl">{aboutCopy.team.lead}</p>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {aboutCopy.team.people.map((person) => (
            <Link
              key={person.initials}
              href="/contact?topic=team"
              className={`${styles.teamCard} group rounded-card border-line bg-surface block overflow-hidden border focus-visible:outline-offset-4`}
            >
              <div className="relative aspect-[5/6] overflow-hidden">
                <Image
                  src={person.portrait}
                  alt={`Initials ${person.initials} on a brand gradient, placeholder portrait for ${person.name.toLowerCase()}`}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                  className={`${styles.portrait} object-cover`}
                />
                <div
                  className={`${styles.teamInfo} theme-dark bg-bg/95 text-fg absolute inset-x-0 bottom-0 p-6`}
                >
                  <p className="eyebrow text-muted">{person.role}</p>
                  <p className="mt-3 flex items-center justify-between text-sm">
                    <span>{aboutCopy.team.linkedInStatus}</span>
                    <ArrowUpRight aria-hidden="true" className="size-5" />
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 p-6">
                <div>
                  <p className="eyebrow text-muted">
                    {aboutCopy.team.placeholderLabel}
                  </p>
                  <h3 className="type-h3 mt-2">{person.name}</h3>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="text-accent size-6 shrink-0"
                />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Culture() {
  return (
    <section
      className="theme-light bg-bg text-fg overflow-hidden py-20"
      aria-labelledby="culture-title"
    >
      <Container>
        <h2 id="culture-title" className="eyebrow text-muted mb-10">
          {aboutCopy.culture.eyebrow}
        </h2>
      </Container>
      <Marquee>
        {aboutCopy.culture.words.map((word) => (
          <span
            key={word}
            className="flex items-center gap-10 text-4xl font-semibold whitespace-nowrap md:text-6xl"
          >
            {word}
            <Tri className="text-accent size-4" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}

function Join() {
  return (
    <section
      className="theme-blush section-y bg-bg text-fg"
      aria-labelledby="join-title"
    >
      <Container className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow text-accent mb-6">{aboutCopy.join.eyebrow}</p>
          <h2 id="join-title" className="type-h2 max-w-4xl">
            {aboutCopy.join.title}
          </h2>
          <p className="type-lead text-muted mt-6 max-w-2xl">
            {aboutCopy.join.lead}
          </p>
        </div>
        <ButtonLink
          href="/contact?topic=careers"
          size="lg"
          arrow
          className="w-fit shrink-0"
        >
          {aboutCopy.join.button}
        </ButtonLink>
      </Container>
    </section>
  );
}

export function AboutSections() {
  return (
    <>
      <Manifesto />
      <AboutTimeline />
      <Values />
      <Team />
      <HomeStats />
      <Culture />
      <Join />
    </>
  );
}
