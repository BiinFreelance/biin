import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { env } from "@/lib/env";

const professionalService = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "BIIN",
  url: env.NEXT_PUBLIC_SITE_URL,
  description: "IT and digital marketing services.",
  serviceType: [
    "Web & App Development",
    "Cloud & DevOps",
    "SEO & Content",
    "Performance Marketing",
    "Social & Brand",
    "AI & Automation",
  ],
};

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalService).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}
