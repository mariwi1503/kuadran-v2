import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { HeroCanvas } from "@/three/hero-canvas";
import type { HeroObjectName } from "@/three/hero-canvas";
import { HeroActions } from "./hero-actions";

/** Letak 3D dan lebar judul di tablet. Di desktop keduanya sama. */
const layouts = {
  regular: { stage: "tablet:inset-[0_0_0_47%]", title: "tablet:max-w-[9.5em]" },
  service: { stage: "tablet:inset-[0_0_0_43%]", title: "tablet:max-w-[11em]" },
} as const;

interface PageHeroProps {
  title: string;
  description: string;
  actions: ReactNode;
  object: HeroObjectName;
  objectLabel: string;
  /** Gambar pengganti kalau WebGL tidak tersedia. */
  fallback: ReactNode;
  layout?: keyof typeof layouts;
}

/** Hero semua halaman selain Beranda. */
export function PageHero(props: PageHeroProps) {
  const { title, description, actions, object, objectLabel, fallback, layout = "regular" } = props;
  const { stage, title: titleWidth } = layouts[layout];

  return (
    // Gradasi di desain dimulai dari balik navbar setinggi 88px, jadi latarnya dilebihkan ke atas.
    <section
      data-hero
      className="relative flex flex-col overflow-hidden bg-hero bg-size-[100%_calc(100%+88px)] bg-bottom tablet:h-[clamp(582px,68vw-88px,652px)] desktop:h-193"
    >
      <div
        className={cn(
          "relative h-[clamp(350px,92vw,520px)] mask-[linear-gradient(#000_82%,transparent)] tablet:absolute tablet:h-auto tablet:mask-none desktop:inset-0",
          stage,
        )}
      >
        <HeroCanvas object={object} label={objectLabel} fallback={fallback} />
      </div>
      <div className="pointer-events-none relative z-1 mx-auto w-full max-w-[1360px] px-6 pb-13 tablet:my-auto tablet:pb-0">
        <h1
          className={cn(
            "max-w-[11em] font-heading text-[clamp(26px,8.8vw,48px)] leading-[1.12] font-medium tracking-[-0.025em] tablet:text-[4.2vw] desktop:max-w-[11em] desktop:text-[clamp(34px,3.9vw,56px)]",
            titleWidth,
          )}
        >
          {title}
        </h1>
        <p className="mt-5 max-w-[450px] text-[17px] leading-[1.55] tablet:mt-6.5 tablet:max-w-[39vw] tablet:text-lg tablet:leading-[1.55] desktop:max-w-[450px] desktop:text-[19px]">
          {description}
        </p>
        <HeroActions className="mt-8.5">{actions}</HeroActions>
      </div>
    </section>
  );
}
