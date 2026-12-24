import type { Metadata } from "next";
import { portfolioContact, portfolioHero } from "@/content/portfolio";
import { site } from "@/content/site";
import { ContactSection } from "@/features/contact/contact-section";
import { PortfolioHero } from "@/features/portfolio/portfolio-hero";
import { ProjectSection } from "@/features/portfolio/project-section";

export const metadata: Metadata = {
  title: site.nav.portfolio.label,
  description: portfolioHero.description,
};

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <ProjectSection />
      <ContactSection title={portfolioContact.title} />
    </>
  );
}
