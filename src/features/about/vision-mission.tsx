import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { visionMission } from "@/content/about";

export function VisionMission() {
  return (
    <Section spacing="spacious">
      <div className="grid gap-x-18 gap-y-12 tablet:grid-cols-2">
        {visionMission.map((item) => (
          <div key={item.title}>
            <Heading className="text-brand-text">{item.title}</Heading>
            <p className="mt-5.5 text-title leading-[1.5]">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
