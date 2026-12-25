import type { Metadata } from "next";
import { getContent } from "@/content/get-content";
import { ContactSection } from "@/features/contact/contact-section";
import { PortfolioHero } from "@/features/portfolio/portfolio-hero";
import { ProjectSection } from "@/features/portfolio/project-section";
import { getAlternates } from "@/lib/get-alternates";

export async function generateMetadata(): Promise<Metadata> {
  const { portfolioHero, site } = await getContent();
  return {
    title: site.nav.portfolio.label,
    description: portfolioHero.description,
    alternates: getAlternates(site.nav.portfolio.href),
  };
}

export default async function PortfolioPage() {
  const { portfolioContact } = await getContent();

  return (
    <>
      <PortfolioHero />
      <ProjectSection />
      <ContactSection title={portfolioContact.title} />
    </>
  );
}
