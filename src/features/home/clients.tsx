import { Tri } from "@/components/brand/tri";
import { Marquee } from "@/components/motion/marquee";
import { Container } from "@/components/ui/container";
import { homeCopy } from "@/content/home";
import styles from "./home.module.css";

function Names({ reverse = false }: { reverse?: boolean }) {
  const names = reverse
    ? [...homeCopy.clients.names].reverse()
    : homeCopy.clients.names;
  return (
    <div className={reverse ? styles.marqueeReverse : undefined}>
      <Marquee>
        {names.map((name) => (
          <span
            key={name}
            className={`${styles.outlineName} flex items-center gap-8 text-4xl font-semibold whitespace-nowrap md:text-6xl`}
          >
            {name}
            <Tri className="text-accent size-3" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

export function HomeClients() {
  return (
    <section
      aria-label="Illustrative client names"
      className="theme-light bg-bg text-fg overflow-hidden py-16"
    >
      <Container>
        <p className="eyebrow text-muted mb-8">{homeCopy.clients.eyebrow}</p>
      </Container>
      <div className="space-y-5">
        <Names />
        <Names reverse />
      </div>
    </section>
  );
}
