import { FeatureGrid } from "@/components/shared/feature-grid";
import { SampleNote } from "@/components/shared/sample-note";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { servicePageTexts } from "@/content/service-pages";
import type { Feature } from "@/content/types";

export function ServiceProducts({ items }: { items: readonly Feature[] }) {
  const { productsTitle, isSample, sampleNote } = servicePageTexts;

  return (
    <Section id="produk" tone="mist" spacing="spacious">
      <Heading className="max-w-[900px]">{productsTitle}</Heading>
      <SampleNote isSample={isSample} note={sampleNote} tone="muted" />
      <FeatureGrid items={items} />
    </Section>
  );
}
