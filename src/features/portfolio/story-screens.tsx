import Image from "next/image";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";
import type { ProjectStory } from "@/content/types";

export async function StoryScreens({ screens }: Pick<ProjectStory, "screens">) {
  const { storyTexts } = await getContent();
  return (
    <Section tone="mist" spacing="spacious">
      <Heading>{storyTexts.screensTitle}</Heading>
      <div className="mt-12 grid gap-x-7 gap-y-14 tablet:grid-cols-2 desktop:gap-x-10 desktop:gap-y-12">
        {screens.map(({ title, description, image }) => (
          <figure key={title}>
            <Image
              {...image}
              alt={image.alt}
              sizes="(min-width: 1101px) 636px, (min-width: 701px) 48vw, 100vw"
              className="aspect-800/446 w-full bg-art-ground object-cover"
            />
            <figcaption className="mt-3.5">
              <strong className="block text-title leading-[1.6] font-semibold">{title}</strong>
              {description}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
