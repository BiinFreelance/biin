import { HomeHero } from "@/features/home/hero";
import { HomeClients } from "@/features/home/clients";
import { HomeServices } from "@/features/home/services-bento";
import { HomeSelectedWork } from "@/features/home/selected-work";
import { HomeProcess } from "@/features/home/process";
import { HomeStats } from "@/features/home/stats";
import { HomeCta } from "@/features/home/cta";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeClients />
      <HomeServices />
      <HomeSelectedWork />
      <HomeProcess />
      <HomeStats />
      <HomeCta />
    </>
  );
}
