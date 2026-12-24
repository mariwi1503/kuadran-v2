import Image from "next/image";
import { Button } from "@/components/ui/button";
import { aboutHero, aboutHeroImage } from "@/content/about";
import { site } from "@/content/site";
import { HeroCanvas } from "@/three/hero-canvas";

export function AboutHero() {
  const { consultation } = site.nav;

  return (
    // Gradasi di desain dimulai dari balik navbar setinggi 88px, jadi latarnya dilebihkan ke atas.
    <section
      data-hero
      className="relative flex flex-col overflow-hidden bg-hero-map bg-size-[100%_calc(100%+88px)] bg-bottom tablet:h-178 desktop:h-203"
    >
      <div className="relative h-[clamp(270px,74vw,480px)] mask-[linear-gradient(#000_82%,transparent)] tablet:absolute tablet:inset-0 tablet:h-auto tablet:mask-none">
        <HeroCanvas
          object="map"
          label={aboutHero.objectLabel}
          fallback={
            <Image
              {...aboutHeroImage}
              alt=""
              sizes="76vw"
              className="absolute bottom-[8%] left-[12%] h-auto w-[76%]"
            />
          }
        />
      </div>
      <div className="pointer-events-none relative z-1 mx-auto grid w-full max-w-[1360px] items-start px-6 pb-13 tablet:mt-12 tablet:pb-0 desktop:mt-16 desktop:grid-cols-[8fr_4fr] desktop:gap-x-16">
        <h1 className="max-w-[16em] font-heading text-[clamp(26px,8.8vw,48px)] leading-[1.12] font-medium tracking-[-0.025em] tablet:text-[5vw] tablet:text-balance desktop:text-[clamp(34px,3.9vw,56px)]">
          {aboutHero.title}
        </h1>
        <div>
          <p className="mt-5 max-w-120 text-[17px] leading-[1.55] tablet:mt-4 tablet:max-w-140 tablet:text-lg tablet:leading-[1.55] desktop:mt-1.5 desktop:max-w-120 desktop:text-[19px]">
            {aboutHero.description}
          </p>
          <div className="pointer-events-auto mt-6.5 tablet:mt-5 desktop:mt-6.5">
            <Button href={consultation.href} className="w-full tablet:w-auto">
              {consultation.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
