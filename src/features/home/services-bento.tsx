import Link from "next/link";
import type { Route } from "next";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { services, type Service } from "@/content/services";
import { homeCopy } from "@/content/home";
import { cn } from "@/lib/cn";
import { ServiceMiniUi } from "./service-mini-ui";

const spans = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-6",
] as const;

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const featured = index === 0;
  return (
    <SpotlightCard
      className={cn(
        "group border-line relative flex min-h-80 flex-col justify-between gap-5 border p-7 transition-colors md:p-9 lg:min-h-88",
        spans[index],
        featured && "theme-maroon bg-bg text-fg lg:min-h-[35rem]",
      )}
    >
      <Link
        href={`/services/${service.slug}` as Route}
        aria-label={`Explore ${service.title}`}
        className="rounded-card absolute inset-0 z-10 focus-visible:outline-3 focus-visible:outline-offset-[-5px]"
      />
      <div className="pointer-events-none relative flex items-start justify-between gap-4">
        <span className="eyebrow text-muted">
          0{index + 1} / {service.kind}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="text-accent size-6 shrink-0 opacity-0 transition-[opacity,transform] duration-300 group-focus-within:rotate-45 group-focus-within:opacity-100 group-hover:rotate-45 group-hover:opacity-100 motion-reduce:transition-none"
        />
      </div>
      <ServiceMiniUi slug={service.slug} />
      <div className="pointer-events-none relative">
        <h3 className="type-h3 text-fg max-w-lg font-semibold">
          {service.title}
        </h3>
        <p className="text-muted mt-3 max-w-md">{service.summary}</p>
        {featured && (
          <ul className="border-line text-fg mt-9 space-y-3 border-t pt-6 text-sm">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="bg-accent size-1.5 rounded-full"
                />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </SpotlightCard>
  );
}

export function HomeServices() {
  const { eyebrow, title, lead } = homeCopy.services;
  return (
    <section className="theme-dark section-y bg-bg text-fg">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={lead} />
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-flow-dense lg:grid-cols-6">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
