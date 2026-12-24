import { HeroActions } from "@/components/shared/hero-actions";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { homeHero } from "@/content/home";
import { site } from "@/content/site";
import { HeroStage } from "./hero-stage";

export function HomeHero() {
  const { title, primaryAction, secondaryAction } = homeHero;

  return (
    <HeroStage>
      <div className="pointer-events-none relative z-1 mx-auto w-full max-w-[1360px] px-6 pb-9 tablet:my-auto tablet:pb-0">
        <h1 className="max-w-[10.6em] font-heading text-[clamp(26px,8.8vw,48px)] leading-[1.1] font-medium tracking-[-0.025em] tablet:text-[5.1vw] desktop:text-[clamp(34px,4.5vw,66px)]">
          {title}
        </h1>
        <p className="mt-5 max-w-115 text-[17px] leading-[1.55] tablet:mt-7 tablet:max-w-[39vw] tablet:text-lg tablet:leading-[1.55] desktop:max-w-115 desktop:text-[19px]">
          {site.description}
        </p>
        <HeroActions className="mt-9">
          <Button href={primaryAction.href} className="w-full tablet:w-auto">
            {primaryAction.label}
          </Button>
          <TextLink href={secondaryAction.href} className="font-medium">
            {secondaryAction.label}
          </TextLink>
        </HeroActions>
      </div>
    </HeroStage>
  );
}
