import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { StepLine } from "@/components/brand/step-line";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main className="theme-maroon bg-bg text-fg flex min-h-screen items-center">
      <Container>
        <Logo className="text-muted w-40" />
        <p className="eyebrow text-muted mt-12">404 / Page not found</p>
        <h1 className="type-h1 mt-5 font-semibold">A wrong turn.</h1>
        <p className="type-lead text-muted mt-5">
          The page you are looking for is not here.
        </p>
        <Link
          href="/"
          className="rounded-pill border-line hover:bg-surface mt-8 inline-block border px-6 py-3"
        >
          Return home
        </Link>
        <StepLine className="text-muted mt-16 h-8 w-full" />
      </Container>
    </main>
  );
}
