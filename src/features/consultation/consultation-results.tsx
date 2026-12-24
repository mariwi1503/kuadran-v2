import { FeatureGrid } from "@/components/shared/feature-grid";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { consultationResults } from "@/content/consultation";

export function ConsultationResults() {
  return (
    <Section tone="mist" spacing="spacious">
      <Heading className="max-w-[900px]">{consultationResults.title}</Heading>
      <FeatureGrid items={consultationResults.items} />
    </Section>
  );
}
