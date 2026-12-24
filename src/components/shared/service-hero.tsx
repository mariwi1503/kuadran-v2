import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { serviceHeroActions } from "@/content/services";
import type { NavLink } from "@/content/types";
import type { HeroObjectName } from "@/three/hero-canvas";
import { PageHero } from "./page-hero";

interface ServiceHeroProps {
  title: string;
  description: string;
  object: HeroObjectName;
  objectLabel: string;
  /** Tampil kalau WebGL tidak tersedia. */
  illustration: ReactNode;
  secondaryAction?: NavLink;
}

/** Hero Konsultasi IT dan halaman layanan. */
export function ServiceHero({
  illustration,
  secondaryAction = serviceHeroActions.secondary,
  ...hero
}: ServiceHeroProps) {
  const { primary } = serviceHeroActions;

  return (
    <PageHero
      {...hero}
      layout="service"
      fallback={
        <div
          aria-hidden="true"
          className="absolute top-[6%] right-[11%] w-[78%] tablet:top-[14%] tablet:right-[4%] tablet:w-[42%]"
        >
          {illustration}
        </div>
      }
      actions={
        <>
          <Button href={primary.href} className="w-full tablet:w-auto">
            {primary.label}
          </Button>
          <TextLink href={secondaryAction.href} className="font-medium">
            {secondaryAction.label}
          </TextLink>
        </>
      }
    />
  );
}
