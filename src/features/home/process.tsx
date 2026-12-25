import { SampleNote } from "@/components/shared/sample-note";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";
import type { ProcessStep } from "@/content/types";

export async function Process() {
  const { homeProcess } = await getContent();
  const { title, isSample, sampleNote, steps, deliverableLabel } = homeProcess;

  return (
    <Section tone="brandDark" spacing="compact">
      <Heading className="max-w-[900px]">{title}</Heading>
      <SampleNote isSample={isSample} note={sampleNote} tone="inherit" />
      <ol className="mt-11 grid gap-7 tablet:mt-12 tablet:grid-cols-3 tablet:gap-y-11 desktop:gap-x-12">
        {steps.map((step: ProcessStep, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[52px_minmax(0,1fr)] border-t-2 border-white pt-6 tablet:block"
          >
            <span
              aria-hidden="true"
              className="block font-heading text-figure-lg leading-none font-medium"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="mb-2 text-title leading-[1.3] font-semibold tablet:mt-5">
                {step.title}
              </h3>
              {step.duration && (
                <p className="mb-2 text-base leading-[1.6] font-semibold">{step.duration}</p>
              )}
              <p>{step.description}</p>
              <p className="mt-3.5">
                <strong className="font-semibold">{deliverableLabel}</strong> {step.deliverable}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
