import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/shared/case-study";
import { FaqSection } from "@/components/shared/faq-section";
import { FeatureSplit } from "@/components/shared/feature-split";
import { ServiceHero } from "@/components/shared/service-hero";
import { getContent } from "@/content/get-content";
import { appServices } from "@/content/id/services";
import type { ServicePage as ServicePageContent } from "@/content/types";
import { ContactSection } from "@/features/contact/contact-section";
import { ServiceIllustration } from "@/features/services/service-illustration";
import { ServiceProducts } from "@/features/services/service-products";
import { ServiceSigns } from "@/features/services/service-signs";
import { getAlternates } from "@/lib/get-alternates";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

/** Alamat di luar daftar layanan langsung menjadi 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return appServices.map(({ slug }) => ({ slug }));
}

async function getService(params: ServicePageProps["params"]) {
  const { slug } = await params;
  const content = await getContent();
  const service = content.appServices.find((item) => item.slug === slug);
  if (!service) notFound();
  const page: ServicePageContent = content.servicePages[service.id];
  return { service, page };
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { service, page } = await getService(params);
  return {
    title: service.name,
    description: page.description,
    alternates: getAlternates(service.href),
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { service, page } = await getService(params);
  const { servicePageTexts, serviceHeroActions } = await getContent();
  const { id, name } = service;
  const { strengths, caseStudy } = page;
  const illustration = <ServiceIllustration service={id} label={strengths.illustrationLabel} />;

  return (
    <>
      <ServiceHero
        title={page.title}
        description={page.description}
        object={id}
        objectLabel={servicePageTexts.objectLabel(name)}
        illustration={illustration}
        secondaryAction={caseStudy ? serviceHeroActions.secondary : serviceHeroActions.products}
      />
      <ServiceSigns title={servicePageTexts.signsTitle(name)} items={page.signs} />
      <FeatureSplit title={strengths.title} items={strengths.items} illustration={illustration} />
      <ServiceProducts items={page.products} />
      {caseStudy && <CaseStudy {...caseStudy} />}
      <FaqSection
        title={servicePageTexts.faqTitle(name)}
        items={page.faq}
        // Tanpa contoh kasus, bagian ini tepat di bawah bagian abu-abu.
        tone={caseStudy ? "mist" : "white"}
      />
      <ContactSection title={servicePageTexts.contactTitle(name)} defaultNeed={name} />
    </>
  );
}
