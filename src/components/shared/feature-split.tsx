import type { ReactNode } from "react";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import type { Feature } from "@/content/types";

interface FeatureSplitProps {
  title: string;
  illustration: ReactNode;
  items: readonly Feature[];
}

/** Ilustrasi di kiri dan daftar di kanan, di latar gelap. */
export function FeatureSplit({ title, illustration, items }: FeatureSplitProps) {
  return (
    <Section tone="graphite" spacing="spacious">
      <Heading className="max-w-[900px]">{title}</Heading>
      <div className="mt-14 grid items-center gap-x-18 gap-y-12 desktop:grid-cols-[7fr_5fr]">
        <div className="tablet:max-w-[560px] desktop:max-w-none">{illustration}</div>
        <div className="border-b border-line-dark">
          {items.map((item) => (
            <div key={item.title} className="border-t border-line-dark py-5">
              <h3 className="text-[21px] leading-[1.3] font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-soft-dark">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
