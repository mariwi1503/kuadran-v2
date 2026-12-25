import { DirectorSection } from "@/components/shared/director-section";
import { Heading } from "@/components/ui/heading";
import { getContent } from "@/content/get-content";

export async function DirectorMessage() {
  const { aboutDirector } = await getContent();
  return (
    <DirectorSection
      variant="full"
      heading={<Heading className="mb-8">{aboutDirector.title}</Heading>}
    >
      <div className="grid max-w-155 gap-4.5 text-lead">
        {aboutDirector.message.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </DirectorSection>
  );
}
