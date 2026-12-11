import { ContactSections } from "@/features/contact/contact-sections";
import { services } from "@/content/services";
import { contactCopy } from "@/content/contact";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("Contact", contactCopy.lead, "/contact");

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; topic?: string }>;
}) {
  const { service, topic } = await searchParams;
  const initialService = services.some((item) => item.slug === service)
    ? service!
    : "";
  const initialTopic = topic === "careers" || topic === "team" ? topic : "";
  return (
    <ContactSections
      initialService={initialService}
      initialTopic={initialTopic}
    />
  );
}
