import { LegalPage } from "@/features/legal/legal-page";
import { legalCopy } from "@/content/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("Terms", legalCopy.terms.intro, "/terms");

export default function TermsPage() {
  return <LegalPage document={legalCopy.terms} />;
}
