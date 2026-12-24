import { NumberedSteps } from "@/components/shared/numbered-steps";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { consultationSteps } from "@/content/consultation";

export function ConsultationSteps() {
  const { title, steps, closing } = consultationSteps;

  return (
    <Section tone="brandDark" spacing="spacious">
      <Heading className="max-w-[900px]">{title}</Heading>
      <NumberedSteps items={steps} columns={3} />
      <p className="mt-11 max-w-[700px] text-[19px]">{closing}</p>
    </Section>
  );
}
