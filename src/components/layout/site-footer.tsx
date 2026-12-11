import Link from "next/link";
import type { Route } from "next";
import { StepLine } from "@/components/brand/step-line";
import { Container } from "@/components/ui/container";
import { contact, nav, socials } from "@/content/site";
import { homeCopy } from "@/content/home";
import {
  BackToTop,
  FooterEmail,
  FooterProjectLink,
  KochiClock,
  Newsletter,
} from "./footer-interactions";
import { FooterLogoGate } from "./footer-logo-gate";
import styles from "./footer.module.css";

export function SiteFooter() {
  return (
    <footer
      className={`${styles.footer} ${styles.curtain} theme-maroon bg-bg text-fg`}
    >
      <Container className="overflow-hidden pt-18 pb-5 md:pt-28">
        <div className="grid items-end gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow text-muted mb-6">{homeCopy.footer.eyebrow}</p>
            <h2 className="type-display max-w-5xl font-semibold">
              <span className={styles.riseWord}>Let&apos;s</span>{" "}
              <span className={styles.riseWord}>build</span>{" "}
              <span className={styles.riseWord}>it</span>{" "}
              <em className={`${styles.riseWord} text-accent font-normal`}>
                together.
              </em>
            </h2>
          </div>
          <FooterProjectLink />
        </div>
        <div className="border-line mt-12 border-t pt-7">
          <FooterEmail />
        </div>
        <div className="border-line mt-16 grid gap-10 border-t pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="eyebrow text-muted mb-5">Services</h3>
            <nav aria-label="Footer services" className="grid gap-3">
              {[
                { label: "Web & App", href: "/services" },
                { label: "Cloud & DevOps", href: "/services" },
                { label: "SEO & Content", href: "/services" },
                { label: "Performance", href: "/services" },
                { label: "Social & Brand", href: "/services" },
                { label: "AI & Automation", href: "/services" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href as Route}
                  className="w-fit text-sm hover:underline"
                >
                  {item.label}{" "}
                  <span aria-hidden="true" className={styles.linkArrow}>
                    ↗
                  </span>
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h3 className="eyebrow text-muted mb-5">Company</h3>
            <nav aria-label="Footer company" className="grid gap-3">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href as Route}
                  className="w-fit text-sm hover:underline"
                >
                  {item.label}{" "}
                  <span aria-hidden="true" className={styles.linkArrow}>
                    ↗
                  </span>
                </Link>
              ))}
            </nav>
            <h3 className="eyebrow text-muted mt-10 mb-5">Social</h3>
            <div className="grid gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-fit text-sm hover:underline"
                >
                  {item.label}{" "}
                  <span aria-hidden="true" className={styles.linkArrow}>
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="eyebrow text-muted mb-5">Studio</h3>
            <address className="text-sm not-italic">
              {homeCopy.footer.studio}
              <br />
              <span className="text-muted">Street address to be confirmed</span>
            </address>
            <KochiClock />
            <a
              className="mt-7 inline-block text-sm underline underline-offset-4"
              href={`mailto:${contact.email}`}
            >
              Write to the studio ↗
            </a>
          </div>
          <div>
            <h3 className="eyebrow text-muted mb-5">The occasional note</h3>
            <Newsletter />
          </div>
        </div>
        <StepLine className="text-accent mt-16 h-7 w-full" />
        <div className="-mx-4 md:-mx-8">
          <FooterLogoGate />
        </div>
        <div className="border-line text-muted mt-3 flex flex-wrap items-center justify-between gap-5 border-t pt-4 text-xs">
          <span>© {new Date().getFullYear()} BIIN</span>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms
            </Link>
          </div>
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
