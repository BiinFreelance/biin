import { Counter } from "@/components/motion/counter";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/container";
import { homeCopy } from "@/content/home";

export function HomeStats() {
  const { stats } = homeCopy;
  return (
    <section className="theme-maroon section-y bg-bg text-fg relative overflow-hidden">
      <div
        aria-hidden="true"
        className="text-accent pointer-events-none absolute -right-[18%] -bottom-[28%] w-[85vw] opacity-[.05]"
      >
        <Logo variant="secondary" className="w-full" />
      </div>
      <Container className="relative">
        <p className="eyebrow text-muted mb-6">{stats.eyebrow}</p>
        <h2 className="type-h2 max-w-4xl font-normal">{stats.title}</h2>
        <div className="border-line mt-16 grid grid-cols-2 border-t border-l md:grid-cols-4">
          {stats.items.map((item) => (
            <div
              key={item.label}
              className="border-line min-h-44 border-r border-b p-5 md:p-8"
            >
              <p className="type-h2 font-semibold tabular-nums">
                <Counter value={item.value} suffix={item.suffix} />
              </p>
              <p className="text-muted mt-4 text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
