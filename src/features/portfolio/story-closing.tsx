import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { storyTexts } from "@/content/portfolio";
import { appServices } from "@/content/services";
import { site } from "@/content/site";
import type { ProjectCategory } from "@/content/types";

/** Tempat testimoni dan ajakan melihat layanan terkait. */
export function StoryClosing({ category }: { category: ProjectCategory }) {
  const { testimonial, question, serviceAction, moreAction } = storyTexts;
  const service = appServices.find((item) => item.id === category);

  return (
    <Section spacing="spacious">
      <div className="border-2 border-dashed border-field p-10">
        <h2 className="text-2xl leading-[1.3] font-semibold">{testimonial.title}</h2>
        <p className="mt-2 max-w-[640px] text-lg leading-[1.6]">{testimonial.description}</p>
      </div>
      <div className="mt-18 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <p className="text-[26px] leading-[1.35] font-semibold">{question}</p>
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-lg leading-[1.6] font-semibold">
          {service && <TextLink href={service.href}>{serviceAction(service.name)}</TextLink>}
          <TextLink href={site.nav.portfolio.href}>{moreAction}</TextLink>
        </div>
      </div>
    </Section>
  );
}
