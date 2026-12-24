import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { storyTexts } from "@/content/portfolio";
import type { ProjectStory } from "@/content/types";

export function StoryResults({ results }: Pick<ProjectStory, "results">) {
  return (
    <Section tone="brandDark" spacing="spacious">
      <Heading>{storyTexts.resultsTitle}</Heading>
      <div className="mt-13 grid gap-x-10 gap-y-8 tablet:grid-cols-3">
        {results.map(({ value, label }) => (
          <p key={value} className="border-t-2 border-white pt-6 text-[19px]">
            <strong className="mb-2 block font-heading text-[clamp(24px,2.4vw,34px)] leading-[1.2] font-medium">
              {value}
            </strong>
            {label}
          </p>
        ))}
      </div>
    </Section>
  );
}
