import type { Metadata } from "next";
import { getContent } from "@/content/get-content";
import { ContactSection } from "@/features/contact/contact-section";
import { AiOverview } from "@/features/home/ai-overview";
import { ClientLogos } from "@/features/home/client-logos";
import { FeaturedCases } from "@/features/home/featured-cases";
import { Guarantees } from "@/features/home/guarantees";
import { HomeDirector } from "@/features/home/home-director";
import { HomeHero } from "@/features/home/home-hero";
import { Problems } from "@/features/home/problems";
import { Process } from "@/features/home/process";
import { ServicesOverview } from "@/features/home/services-overview";
import { WebsitePromo } from "@/features/home/website-promo";
import { getAlternates } from "@/lib/get-alternates";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return { alternates: getAlternates(site.nav.home.href) };
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ClientLogos />
      <Problems />
      <ServicesOverview />
      <AiOverview />
      <WebsitePromo />
      <FeaturedCases />
      <Process />
      <Guarantees />
      <HomeDirector />
      <ContactSection />
    </>
  );
}
