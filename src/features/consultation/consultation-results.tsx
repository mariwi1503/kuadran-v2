import { FeatureGrid } from "@/components/shared/feature-grid";
import { SampleNote } from "@/components/shared/sample-note";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";

export async function ConsultationResults() {
  const { consultationResults } = await getContent();
  const { title, isSample, sampleNote, items } = consultationResults;

  return (
    <Section tone="mist" spacing="spacious">
      <Heading className="max-w-[900px]">{title}</Heading>
      <SampleNote isSample={isSample} note={sampleNote} tone="muted" />
      <FeatureGrid items={items} />
    </Section>
  );
}
