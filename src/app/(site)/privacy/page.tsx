import { LegalPage } from "@/features/legal/legal-page";
import { legalCopy } from "@/content/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(
  "Privacy",
  legalCopy.privacy.intro,
  "/privacy",
);

export default function PrivacyPage() {
  return <LegalPage document={legalCopy.privacy} />;
}
