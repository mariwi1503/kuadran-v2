import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";
import type { ProjectStory } from "@/content/types";

export async function StoryResults({ results }: Pick<ProjectStory, "results">) {
  const { storyTexts } = await getContent();
  return (
    <Section tone="brandDark" spacing="spacious">
      <Heading>{storyTexts.resultsTitle}</Heading>
      <div className="mt-13 grid gap-x-10 gap-y-8 tablet:grid-cols-3">
        {results.map(({ value, label }) => (
          <p key={value} className="border-t-2 border-white pt-6 text-lead">
            <strong className="mb-2 block font-heading text-figure leading-[1.2] font-medium">
              {value}
            </strong>
            {label}
          </p>
        ))}
      </div>
    </Section>
  );
}
