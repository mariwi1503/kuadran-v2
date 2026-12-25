"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { Content } from "@/content/types";
import { HeroCanvas } from "@/three/hero-canvas";
import { LogoFallback } from "./logo-fallback";
import { ServicePicks } from "./service-picks";

interface HeroStageProps {
  children: ReactNode;
  services: Content["quadrantServices"];
  servicesLabel: string;
  objectLabel: string;
}

/** Menghubungkan logo 3D dengan daftar layanan: menyorot yang satu menggerakkan yang lain. */
export function HeroStage({ children, services, servicesLabel, objectLabel }: HeroStageProps) {
  // Blok merah di logo mewakili layanan terakhir, Custom App.
  const [activeIndex, setActiveIndex] = useState(services.length - 1);
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);

  const choose = (index: number) => {
    setActiveIndex(index);
    setHighlightedIndex(index);
  };

  return (
    // Gradasi di desain dimulai dari balik navbar, jadi latarnya dilebihkan ke atas.
    <section
      data-hero
      className="relative flex flex-col overflow-hidden bg-hero bg-size-[100%_calc(100%+var(--spacing-navbar))] bg-bottom tablet:h-[clamp(662px,76vw-88px,732px)] desktop:h-208"
    >
      <div className="relative h-[clamp(350px,92vw,520px)] mask-[linear-gradient(#000_82%,transparent)] tablet:absolute tablet:inset-[0_0_84px_43%] tablet:h-auto tablet:mask-none desktop:inset-[0_0_108px]">
        <HeroCanvas
          object="logo"
          label={objectLabel}
          fallback={<LogoFallback />}
          showFallbackWhileLoading
          activeIndex={activeIndex}
          onActiveChange={choose}
        />
      </div>
      {children}
      <ServicePicks
        services={services}
        label={servicesLabel}
        highlightedIndex={highlightedIndex}
        onChoose={choose}
        onRelease={() => setHighlightedIndex(null)}
      />
    </section>
  );
}
