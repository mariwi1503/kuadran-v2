import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { TextLink } from "@/components/ui/text-link";
import { getContent } from "@/content/get-content";

export async function AiOverview() {
  const { aiService, homeAi } = await getContent();
  return (
    <Section spacing="spacious">
      <Split
        aside={
          <>
            <Heading>{homeAi.title}</Heading>
            <p className="mt-4.5 max-w-120 text-lead">{homeAi.description}</p>
            <p className="mt-5">
              <TextLink href={aiService.href} className="font-semibold">
                {homeAi.actionLabel}
              </TextLink>
            </p>
          </>
        }
      >
        <div className="border-b border-line-strong">
          {homeAi.items.map((item) => (
            <div key={item.title} className="border-t border-line-strong py-5">
              <h3 className="text-title leading-[1.45] font-semibold">{item.title}</h3>
              <p className="mt-1 text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </Split>
    </Section>
  );
}
