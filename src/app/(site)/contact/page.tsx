import { PageHero } from "@/components/layout/page-hero";
import { PhasePlaceholder } from "@/components/layout/phase-placeholder";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(
  "Contact",
  "Get in touch with BIIN.",
  "/contact",
);
export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Start a conversation"
        title="Contact"
        lead="We look forward to hearing what you are building."
      />
      <PhasePlaceholder />
    </>
  );
}
