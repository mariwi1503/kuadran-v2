import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { storyTexts } from "@/content/portfolio";
import type { ProjectStory } from "@/content/types";

export function StorySummary({ problem, solution }: Pick<ProjectStory, "problem" | "solution">) {
  const parts = [
    { title: storyTexts.problemTitle, paragraphs: problem },
    { title: storyTexts.solutionTitle, paragraphs: solution },
  ];

  return (
    <Section spacing="spacious">
      <div className="grid gap-20">
        {parts.map(({ title, paragraphs }) => (
          <Split key={title} gap="tight" aside={<Heading>{title}</Heading>}>
            <div className="grid gap-4.5 text-lead leading-[1.6]">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Split>
        ))}
      </div>
    </Section>
  );
}
