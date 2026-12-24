import Image from "next/image";
import { CaseResult } from "@/components/shared/case-result";
import { SampleNote } from "@/components/shared/sample-note";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { homeCases } from "@/content/home";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";

const grid = "grid gap-11 mt-11 tablet:gap-x-8 tablet:gap-y-12 desktop:gap-14";

export function FeaturedCases() {
  const lead = getProject(homeCases.lead.slug);
  const others = homeCases.others.map(getProject);

  return (
    <Section id="kasus">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
        <Heading className="max-w-[760px]">{homeCases.title}</Heading>
        <TextLink href={site.nav.portfolio.href} className="font-semibold">
          {homeCases.actionLabel}
        </TextLink>
      </div>
      <SampleNote
        isSample={[lead, ...others].some((project) => project.isSample)}
        note={homeCases.sampleNote}
      />
      <article className={`${grid} items-center tablet:mt-12 tablet:grid-cols-[7fr_5fr]`}>
        <Image
          {...lead.image}
          alt={lead.image.alt}
          sizes="(min-width: 1101px) 733px, (min-width: 701px) 55vw, 100vw"
          className="h-auto w-full"
        />
        <div>
          <p className="text-muted">{lead.client}</p>
          <h3 className="mt-1.5 text-2xl leading-[1.3] font-semibold tablet:text-[28px] tablet:leading-[1.3]">
            {lead.title}
          </h3>
          <p className="mt-3.5 text-lg leading-[1.6]">{homeCases.lead.description}</p>
          <CaseResult {...lead.result} />
        </div>
      </article>
      <div className={`${grid} tablet:mt-18 tablet:grid-cols-2`}>
        {others.map((project) => (
          <article key={project.slug}>
            <Image
              {...project.image}
              alt={project.image.alt}
              sizes="(min-width: 1101px) 628px, (min-width: 701px) 48vw, 100vw"
              className="h-auto w-full"
            />
            <p className="mt-6.5 text-muted">{project.client}</p>
            <h3 className="mt-1.5 text-2xl leading-[1.3] font-semibold">{project.title}</h3>
            <CaseResult {...project.result} />
          </article>
        ))}
      </div>
    </Section>
  );
}
