import { PageHero } from "@/components/layout/page-hero";
import { AboutSections } from "@/features/about/about-sections";
import { aboutCopy } from "@/content/about";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("About", aboutCopy.hero.lead, "/about");
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={aboutCopy.hero.eyebrow}
        title={aboutCopy.hero.title}
        lead={aboutCopy.hero.lead}
      />
      <AboutSections />
    </>
  );
}
