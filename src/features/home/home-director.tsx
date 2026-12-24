import { DirectorSection } from "@/components/shared/director-section";
import { Heading } from "@/components/ui/heading";
import { TextLink } from "@/components/ui/text-link";
import { homeDirector } from "@/content/home";
import { site } from "@/content/site";

export function HomeDirector() {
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
      <p className="max-w-155 text-[19px]">{homeDirector.message}</p>
    </DirectorSection>
  );
}
