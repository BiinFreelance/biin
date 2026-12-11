import Link from "next/link";
import type { Route } from "next";
import { Logo } from "@/components/brand/logo";
import { StepLine } from "@/components/brand/step-line";
import { Container } from "@/components/ui/container";
import { nav, socials } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="theme-maroon bg-bg text-fg">
      <Container className="pt-20 pb-8">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div>
            <p className="eyebrow text-muted mb-5">
              BIIN / Digital possibilities
            </p>
            <p className="type-h3 max-w-xl">Build what comes next.</p>
          </div>
          <div className="flex gap-16">
            <nav aria-label="Footer" className="flex flex-col gap-3">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href as Route}
                  className="hover:underline"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  {item.label}
                </a>
              ))}
              <Link href="/styleguide" className="hover:underline">
                Styleguide
              </Link>
            </div>
          </div>
        </div>
        <StepLine className="text-muted mt-14 h-8 w-full" />
        <Logo className="text-muted mx-auto w-full max-w-4xl" />
        <div className="border-line text-muted mt-8 flex flex-wrap justify-between gap-3 border-t pt-5 text-xs">
          <span>© {new Date().getFullYear()} BIIN</span>
          <span>Foundation / Phase 0</span>
        </div>
      </Container>
    </footer>
  );
}
