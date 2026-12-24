import type { Metadata } from "next";
import { FaqSection } from "@/components/shared/faq-section";
import {
  packageList,
  packagesContact,
  packagesFaq,
  packagesHero,
  websitePackages,
} from "@/content/packages";
import { ContactSection } from "@/features/contact/contact-section";
import { IncludedFeatures } from "@/features/website-packages/included-features";
import { OrderSteps } from "@/features/website-packages/order-steps";
import { PackageGrid } from "@/features/website-packages/package-grid";
import { PackagesHero } from "@/features/website-packages/packages-hero";
import { RenewalCosts } from "@/features/website-packages/renewal-costs";
import { WebsiteExamples } from "@/features/website-packages/website-examples";

export const metadata: Metadata = {
  title: websitePackages.name,
  description: packagesHero.description,
};

export default function WebsitePackagesPage() {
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
