import type { Metadata } from "next";
import { CaseStudy } from "@/components/shared/case-study";
import { FaqSection } from "@/components/shared/faq-section";
import { FeatureSplit } from "@/components/shared/feature-split";
import { ServiceHero } from "@/components/shared/service-hero";
import { getContent } from "@/content/get-content";
import { ConsultationResults } from "@/features/consultation/consultation-results";
import { ConsultationSteps } from "@/features/consultation/consultation-steps";
import { RecommendationIllustration } from "@/features/consultation/recommendation-illustration";
import { ServiceGuide } from "@/features/consultation/service-guide";
import { ContactSection } from "@/features/contact/contact-section";
import { getAlternates } from "@/lib/get-alternates";

export async function generateMetadata(): Promise<Metadata> {
  const { consultation, consultationHero } = await getContent();
  return {
    title: consultation.name,
    description: consultationHero.description,
    alternates: getAlternates(consultation.href),
  };
}

export default async function ConsultationPage() {
  const { consultationCase, consultationFaq, consultationHero, consultationWork } =
    await getContent();

  return (
    <>
      <ServiceHero
        {...consultationHero}
        object="consultation"
        illustration={<RecommendationIllustration label={consultationWork.illustrationLabel} />}
      />
      <ServiceGuide />
      <FeatureSplit
        title={consultationWork.title}
        items={consultationWork.items}
        illustration={<RecommendationIllustration label={consultationWork.illustrationLabel} />}
      />
      <ConsultationResults />
      <ConsultationSteps />
      <CaseStudy {...consultationCase} />
      <FaqSection title={consultationFaq.title} items={consultationFaq.items} />
      <ContactSection />
    </>
  );
}
