import type { Metadata } from "next";
import { CaseStudy } from "@/components/shared/case-study";
import { FaqSection } from "@/components/shared/faq-section";
import { FeatureSplit } from "@/components/shared/feature-split";
import { ServiceHero } from "@/components/shared/service-hero";
import {
  consultationCase,
  consultationFaq,
  consultationHero,
  consultationWork,
} from "@/content/consultation";
import { consultation } from "@/content/services";
import { ConsultationResults } from "@/features/consultation/consultation-results";
import { ConsultationSteps } from "@/features/consultation/consultation-steps";
import { RecommendationIllustration } from "@/features/consultation/recommendation-illustration";
import { ServiceGuide } from "@/features/consultation/service-guide";
import { ContactSection } from "@/features/contact/contact-section";

export const metadata: Metadata = {
  title: consultation.name,
  description: consultationHero.description,
};

export default function ConsultationPage() {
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
