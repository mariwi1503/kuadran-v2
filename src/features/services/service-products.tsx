import { FeatureGrid } from "@/components/shared/feature-grid";
import { SampleNote } from "@/components/shared/sample-note";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";
import type { Feature } from "@/content/types";

export async function ServiceProducts({ items }: { items: readonly Feature[] }) {
  const { servicePageTexts } = await getContent();
  const { productsTitle, isSample, sampleNote } = servicePageTexts;

  return (
    <Section id="produk" tone="mist" spacing="spacious">
      <Heading className="max-w-[900px]">{productsTitle}</Heading>
      <SampleNote isSample={isSample} note={sampleNote} tone="muted" />
      <FeatureGrid items={items} />
    </Section>
  );
}
