import type { Metadata } from "next";
import { getContent } from "@/content/get-content";
import { AboutHero } from "@/features/about/about-hero";
import { CompanyDetails } from "@/features/about/company-details";
import { CompanyStats } from "@/features/about/company-stats";
import { CompanyValues } from "@/features/about/company-values";
import { DirectorMessage } from "@/features/about/director-message";
import { TeamStructure } from "@/features/about/team-structure";
import { VisionMission } from "@/features/about/vision-mission";
import { ContactSection } from "@/features/contact/contact-section";
import { getAlternates } from "@/lib/get-alternates";

export async function generateMetadata(): Promise<Metadata> {
  const { aboutHero, site } = await getContent();
  return {
    title: site.nav.about.label,
    description: aboutHero.description,
    alternates: getAlternates(site.nav.about.href),
  };
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <CompanyStats />
      <DirectorMessage />
      <VisionMission />
      <CompanyValues />
      <TeamStructure />
      <CompanyDetails />
      <ContactSection />
    </>
  );
}
