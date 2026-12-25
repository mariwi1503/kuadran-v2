import { DirectorSection } from "@/components/shared/director-section";
import { Heading } from "@/components/ui/heading";
import { TextLink } from "@/components/ui/text-link";
import { getContent } from "@/content/get-content";

export async function HomeDirector() {
  const { homeDirector, site } = await getContent();
  return (
    <DirectorSection
      heading={
        <Heading size="statement" className="mb-8">
          {homeDirector.title}
        </Heading>
      }
      action={
        <p className="mt-5">
          <TextLink href={site.nav.about.href} className="font-semibold">
            {homeDirector.actionLabel}
          </TextLink>
        </p>
      }
    >
      <p className="max-w-155 text-lead">{homeDirector.message}</p>
    </DirectorSection>
  );
}
