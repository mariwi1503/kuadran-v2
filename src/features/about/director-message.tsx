import { DirectorSection } from "@/components/shared/director-section";
import { Heading } from "@/components/ui/heading";
import { aboutDirector } from "@/content/about";

export function DirectorMessage() {
  return (
    <DirectorSection
      variant="full"
      heading={<Heading className="mb-8">{aboutDirector.title}</Heading>}
    >
      <div className="grid max-w-155 gap-4.5 text-[19px]">
        {aboutDirector.message.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </DirectorSection>
  );
}
