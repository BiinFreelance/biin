import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function TermsPage() {
  return (
    <section className="theme-light bg-bg text-fg min-h-svh pt-40 pb-24">
      <Container>
        <p className="eyebrow text-accent">Legal information</p>
        <h1 className="type-h1 mt-6">Terms</h1>
        <p className="type-lead text-muted mt-8 max-w-2xl">
          Our website terms are being prepared. For questions about working
          together, please get in touch.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block underline underline-offset-4"
        >
          Contact BIIN ↗
        </Link>
      </Container>
    </section>
  );
}
