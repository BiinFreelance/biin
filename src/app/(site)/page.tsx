import { HomeHero } from "@/features/home/hero";
import { HomeClients } from "@/features/home/clients";
import { HomeServices } from "@/features/home/services-bento";
import { HomeSplitScroll } from "@/features/home/split-scroll";
import { HomeSelectedWork } from "@/features/home/selected-work";
import { HomeProcess } from "@/features/home/process";
import { HomeStats } from "@/features/home/stats";
import { HomeTestimonials } from "@/features/home/testimonials";
import { HomeInsights } from "@/features/insights/home-insights";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeClients />
      <HomeServices />
      <HomeSplitScroll />
      <HomeSelectedWork />
      <HomeStats />
      <HomeProcess />
      <HomeTestimonials />
      <HomeInsights />
    </>
  );
}
