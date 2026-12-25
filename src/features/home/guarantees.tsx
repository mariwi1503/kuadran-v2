import { SampleNote } from "@/components/shared/sample-note";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";

export async function Guarantees() {
  const { homeGuarantees } = await getContent();
  const { title, isSample, sampleNote, items } = homeGuarantees;

  return (
    <Section spacing="compact">
      <Heading className="max-w-[900px]">{title}</Heading>
      <SampleNote isSample={isSample} note={sampleNote} />
      <div className="mt-12 grid gap-x-8 gap-y-9 tablet:grid-cols-2 desktop:grid-cols-4">
        {items.map((item) => (
          <div key={item.title} className="border-t-2 border-ink pt-6">
            <p className="font-heading text-figure leading-[1.15] font-medium text-brand">
              {item.value}
            </p>
            <h3 className="mt-4 mb-1.5 text-title leading-[1.3] font-semibold">{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
