import type { Metadata } from "next";
import { aboutHero } from "@/content/about";
import { site } from "@/content/site";
import { AboutHero } from "@/features/about/about-hero";
import { CompanyDetails } from "@/features/about/company-details";
import { CompanyStats } from "@/features/about/company-stats";
import { CompanyValues } from "@/features/about/company-values";
import { DirectorMessage } from "@/features/about/director-message";
import { TeamStructure } from "@/features/about/team-structure";
import { VisionMission } from "@/features/about/vision-mission";
import { ContactSection } from "@/features/contact/contact-section";

export const metadata: Metadata = {
  title: site.nav.about.label,
  description: aboutHero.description,
};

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
