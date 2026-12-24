import Image from "next/image";
import { SampleNote } from "@/components/shared/sample-note";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { TextLink } from "@/components/ui/text-link";
import { getCategoryName, storyTexts } from "@/content/portfolio";
import { caseSection } from "@/content/projects";
import { site } from "@/content/site";
import type { Project, ProjectStory } from "@/content/types";

interface StoryHeaderProps {
  project: Project;
  story: ProjectStory;
}

export function StoryHeader({ project, story }: StoryHeaderProps) {
  const facts = [
    [storyTexts.clientLabel, project.client],
    [storyTexts.serviceLabel, getCategoryName(project.service)],
    [storyTexts.durationLabel, story.duration],
    [storyTexts.usersLabel, story.users],
  ] as const;

  return (
    // Gradasi di desain dimulai dari balik navbar, jadi latarnya dilebihkan ke atas.
    <section className="bg-hero bg-size-[100%_calc(100%+var(--spacing-navbar))] bg-bottom px-6 pt-12">
      <Container>
        <TextLink href={site.nav.portfolio.href} className="font-medium">
          {storyTexts.backLabel}
        </TextLink>
        <Heading as="h1" size="display" className="mt-4 max-w-[17em]">
          {project.title}
        </Heading>
        <SampleNote isSample={project.isSample} note={caseSection.sampleNote} tone="muted" />
        <dl className="mt-11 grid grid-cols-2 gap-x-8 gap-y-6 tablet:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label} className="border-t-2 border-ink pt-4">
              <dt className="text-muted">{label}</dt>
              <dd className="mt-0.5 text-title leading-[1.35] font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <Image
          {...project.image}
          alt={project.image.alt}
          sizes="(min-width: 1360px) 1312px, 100vw"
          loading="eager"
          className="mt-14 aspect-800/446 w-full bg-art-ground object-cover"
        />
      </Container>
    </section>
  );
}
