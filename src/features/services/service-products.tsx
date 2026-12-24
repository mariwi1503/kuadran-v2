import { FeatureGrid } from "@/components/shared/feature-grid";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { servicePageTexts } from "@/content/service-pages";
import type { Feature } from "@/content/types";

export function ServiceProducts({ items }: { items: readonly Feature[] }) {
  return (
    <Section id="produk" tone="mist" spacing="spacious">
      <Heading className="max-w-[900px]">{servicePageTexts.productsTitle}</Heading>
      <FeatureGrid items={items} />
    </Section>
  );
}
