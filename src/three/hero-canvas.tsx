"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { ReactNode } from "react";
import { usePagePath } from "@/lib/use-page-path";
import type { Stage } from "./engine/stage";
import type { CreateHeroObject } from "./types";

/** Import dinamis, jadi tiap halaman hanya mengunduh bendanya sendiri. */
const objects = {
  logo: () => import("./objects/logo"),
  desktop: () => import("./objects/desktop"),
  web: () => import("./objects/web"),
  mobile: () => import("./objects/mobile"),
  custom: () => import("./objects/custom"),
  ai: () => import("./objects/ai"),
  consultation: () => import("./objects/consultation"),
  portfolio: () => import("./objects/portfolio"),
  map: () => import("./objects/map"),
  "price-tag": () => import("./objects/price-tag"),
} satisfies Record<string, () => Promise<{ createObject: CreateHeroObject }>>;

export type HeroObjectName = keyof typeof objects;

interface HeroCanvasProps {
  object: HeroObjectName;
  label: string;
  /** Tampil kalau WebGL tidak tersedia. */
  fallback: ReactNode;
  /** Tampilkan fallback juga selama 3D dimuat. */
  showFallbackWhileLoading?: boolean;
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
}

export function HeroCanvas({
  object,
  label,
  fallback,
  showFallbackWhileLoading = false,
  activeIndex,
  onActiveChange,
}: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<Stage>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const { locale } = usePagePath();
  const isReady = status === "ready";
  const handlePick = useEffectEvent((index: number) => onActiveChange?.(index));

  // Efek berjalan setelah teks hero tampil, jadi teks tidak menunggu kode 3D.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let isCancelled = false;

    const load = async () => {
      const [{ createStage }, { createObject }] = await Promise.all([
        import("./engine/stage"),
        objects[object](),
      ]);
      if (isCancelled) return;
      stageRef.current = createStage({
        canvas,
        pointerArea: canvas.closest<HTMLElement>("[data-hero]") ?? canvas,
        createObject,
        locale,
        onPick: (index) => handlePick(index),
      });
      setStatus("ready");
    };
    load().catch((error: unknown) => {
      console.warn("Hero 3D tidak bisa ditampilkan.", error);
      if (!isCancelled) setStatus("failed");
    });

    return () => {
      isCancelled = true;
      stageRef.current?.dispose();
      stageRef.current = null;
    };
  }, [object, locale]);

  useEffect(() => {
    if (isReady && activeIndex !== undefined) stageRef.current?.setActive(activeIndex);
  }, [isReady, activeIndex]);

  return (
    <>
      {(status === "failed" || (showFallbackWhileLoading && !isReady)) && fallback}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label}
        className="absolute inset-0 size-full touch-pan-y"
      />
    </>
  );
}
