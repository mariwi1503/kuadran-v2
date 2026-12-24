import Image from "next/image";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { caseSection, getProject } from "@/content/projects";
import { site } from "@/content/site";
import type { CaseStudy as CaseStudyContent } from "@/content/types";
import { CaseResult } from "./case-result";
import { SampleNote } from "./sample-note";

/** Bagian "Contoh kasus" di Konsultasi IT dan halaman layanan. */
export function CaseStudy({ slug, problem, solution }: CaseStudyContent) {
  const project = getProject(slug);
  const details = [
    [caseSection.problemLabel, problem],
    [caseSection.solutionLabel, solution],
  ] as const;

  return (
    <Section id="contoh" spacing="spacious">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
        <Heading className="max-w-[900px]">{caseSection.title}</Heading>
        <TextLink href={site.nav.portfolio.href} className="font-semibold">
          {caseSection.actionLabel}
        </TextLink>
      </div>
      <SampleNote isSample={project.isSample} note={caseSection.sampleNote} />
      <article className="mt-11 grid items-center gap-11 tablet:mt-12 tablet:grid-cols-[7fr_5fr] tablet:gap-x-8 tablet:gap-y-12 desktop:gap-14">
        <Image
          {...project.image}
          alt={project.image.alt}
          sizes="(min-width: 1101px) 733px, (min-width: 701px) 55vw, 100vw"
          className="h-auto w-full"
        />
        <div>
          <p className="text-muted">{project.client}</p>
          <h3 className="mt-1.5 mb-5.5 text-2xl leading-[1.3] font-semibold tablet:text-[28px] tablet:leading-[1.3]">
            {project.title}
          </h3>
          <dl className="border-b border-line-panel">
            {details.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[84px_minmax(0,1fr)] gap-4 border-t border-line-panel py-3.5 tablet:grid-cols-1 tablet:gap-0.5 desktop:grid-cols-[92px_minmax(0,1fr)] desktop:gap-4"
              >
                <dt className="font-semibold">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <CaseResult {...project.result} />
        </div>
      </article>
    </Section>
  );
}
