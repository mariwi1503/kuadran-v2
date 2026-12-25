import type { Metadata } from "next";
import { FaqSection } from "@/components/shared/faq-section";
import { getContent } from "@/content/get-content";
import { ContactSection } from "@/features/contact/contact-section";
import { IncludedFeatures } from "@/features/website-packages/included-features";
import { OrderSteps } from "@/features/website-packages/order-steps";
import { PackageGrid } from "@/features/website-packages/package-grid";
import { PackagesHero } from "@/features/website-packages/packages-hero";
import { RenewalCosts } from "@/features/website-packages/renewal-costs";
import { WebsiteExamples } from "@/features/website-packages/website-examples";
import { getAlternates } from "@/lib/get-alternates";

export async function generateMetadata(): Promise<Metadata> {
  const { packagesHero, websitePackages } = await getContent();
  return {
    title: websitePackages.name,
    description: packagesHero.description,
    alternates: getAlternates(websitePackages.href),
  };
}

export default async function WebsitePackagesPage() {
  const { packageList, packagesContact, packagesFaq, websitePackages } = await getContent();

  return (
    <>
      <PackagesHero />
      <PackageGrid />
      <IncludedFeatures />
      <WebsiteExamples />
      <RenewalCosts />
      <OrderSteps />
      <FaqSection title={packagesFaq.title} items={packagesFaq.items} tone="white" />
      <ContactSection
        title={packagesContact.title}
        defaultNeed={websitePackages.name}
        packages={packageList.map(({ id, name }) => ({ id, name }))}
      />
    </>
  );
}
