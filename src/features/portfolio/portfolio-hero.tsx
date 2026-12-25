import { HeroImage } from "@/components/shared/hero-image";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { getContent } from "@/content/get-content";

export async function PortfolioHero() {
  const { portfolioHero, projects } = await getContent();
  const { title, description, primaryAction, secondaryAction, objectLabel } = portfolioHero;

  return (
    <PageHero
      title={title}
      description={description}
      object="portfolio"
      objectLabel={objectLabel}
      fallback={<HeroImage {...projects[0].image} />}
      actions={
        <>
          <Button href={primaryAction.href} className="w-full tablet:w-auto">
            {primaryAction.label}
          </Button>
          <TextLink href={secondaryAction.href} className="font-medium">
            {secondaryAction.label}
          </TextLink>
        </>
      }
    />
  );
}
