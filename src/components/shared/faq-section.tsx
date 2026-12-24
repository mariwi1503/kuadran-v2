import { Accordion } from "@/components/ui/accordion";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import type { Faq } from "@/content/types";
import { RichText } from "./rich-text";

interface FaqSectionProps {
  title: string;
  items: readonly Faq[];
  tone?: "white" | "mist";
}

export function FaqSection({ title, items, tone = "mist" }: FaqSectionProps) {
  return (
    <Section tone={tone} spacing="spacious">
      <Split aside={<Heading>{title}</Heading>}>
        <div className="border-b border-line-strong">
          {items.map((item, index) => (
            <Accordion key={item.question} title={item.question} defaultOpen={index === 0}>
              <RichText value={item.answer} />
            </Accordion>
          ))}
        </div>
      </Split>
    </Section>
  );
}
