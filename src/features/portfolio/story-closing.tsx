import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { getContent } from "@/content/get-content";
import type { Project } from "@/content/types";

/** Ajakan melihat layanan terkait. */
export async function StoryClosing({ categories }: Pick<Project, "categories">) {
  const { appServices, site, storyTexts } = await getContent();
  const { question, serviceAction, moreAction } = storyTexts;
  const service = appServices.find((item) => categories.includes(item.id));

  return (
    <Section spacing="spacious">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <p className="text-title-lg leading-[1.35] font-semibold">{question}</p>
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-body leading-[1.6] font-semibold">
          {service && <TextLink href={service.href}>{serviceAction(service.name)}</TextLink>}
          <TextLink href={site.nav.portfolio.href}>{moreAction}</TextLink>
        </div>
      </div>
    </Section>
  );
}
