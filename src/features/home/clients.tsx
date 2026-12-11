import { Tri } from "@/components/brand/tri";
import { Marquee } from "@/components/motion/marquee";
import { Container } from "@/components/ui/container";
import { homeCopy } from "@/content/home";

export function HomeClients() {
  const { clients } = homeCopy;
  return (
    <section
      aria-label="Illustrative clients"
      className="theme-light bg-bg text-fg overflow-hidden py-12 md:py-16"
    >
      <Container>
        <p className="eyebrow text-muted mb-8">{clients.eyebrow}</p>
      </Container>
      <Marquee>
        {clients.names.map((name) => (
          <span
            key={name}
            className="text-fg flex items-center gap-10 text-xl font-semibold whitespace-nowrap md:text-3xl"
          >
            {name}
            <Tri className="text-accent size-3" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
