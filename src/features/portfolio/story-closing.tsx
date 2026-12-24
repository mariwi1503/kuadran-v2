import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { storyTexts } from "@/content/portfolio";
import { appServices } from "@/content/services";
import { site } from "@/content/site";
import type { ProjectCategory } from "@/content/types";

/** Ajakan melihat layanan terkait. */
export function StoryClosing({ category }: { category: ProjectCategory }) {
  const { question, serviceAction, moreAction } = storyTexts;
  const service = appServices.find((item) => item.id === category);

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
