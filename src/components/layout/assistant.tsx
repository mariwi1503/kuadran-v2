"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { AssistantTopicId } from "@/content/id/assistant";
import { cn } from "@/lib/cn";
import { usePagePath } from "@/lib/use-page-path";
import { RobotCanvas } from "@/three/robot-canvas";
import type { AssistantContent } from "./assistant-content";
import { AssistantPanel } from "./assistant-panel";
import { ChatIcon } from "./chat-icon";
import { CloseIcon } from "./close-icon";

/** Lama robot terlihat sibuk setelah sebuah pertanyaan dipilih. */
const BUSY_DURATION = 2600;

/** Lama balon sapaan tampil saat robot pertama kali muncul. */
const INTRO_DURATION = 6000;

/**
 * Di ponsel hanya kepala robot yang mengisi tombol bulat, supaya tidak menutupi isi halaman.
 * Mulai tablet robot duduk sedikit di atas tepi bawah layar. Saat dibuka ia pindah ke kepala
 * panel, yang ukurannya ada di assistant-panel.
 */
const robotPlaces = {
  button:
    "absolute inset-0 size-full rounded-full tablet:inset-auto tablet:right-0 tablet:-bottom-5 tablet:h-24 tablet:w-21 tablet:rounded-none",
  panel:
    "pointer-events-none fixed bottom-[calc(min(560px,100dvh-148px)+24px)] left-5 h-28 w-22 tablet:right-[316px] tablet:bottom-[calc(min(560px,100dvh-148px)+32px)] tablet:left-auto",
} as const;

/** Tombol di kanan bawah yang membuka tanya jawab otomatis. */
export function Assistant({ content }: { content: AssistantContent }) {
  const { assistant } = content;
  const { pathname } = usePagePath();
  const [isPastHero, setIsPastHero] = useState(false);
  /** Robot baru diunduh setelah tombolnya pernah tampil. */
  const [hasAppeared, setHasAppeared] = useState(false);
  const [robotStatus, setRobotStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [isIntroduced, setIsIntroduced] = useState(false);
  const [isNoticed, setIsNoticed] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  // Mengingat halaman tempat panel dibuka, jadi panel tertutup sendiri saat pindah halaman.
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [history, setHistory] = useState<readonly AssistantTopicId[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const busyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const panelId = useId();
  const isOpen = openPathname === pathname;
  const hasRobot = robotStatus !== "failed";
  const isRobotReady = robotStatus === "ready";
  const hasBubble = isNoticed || (!isIntroduced && robotStatus !== "loading");
  // Robot melambai selama menyapa.
  const closedMode = hasBubble ? "greeting" : "resting";
  const openMode = isBusy ? "busy" : "awake";

  // Muncul setelah hero lewat. Halaman tanpa hero memakai judulnya sebagai patokan.
  useEffect(() => {
    const target = document.querySelector("[data-hero]") ?? document.querySelector("main h1");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      setIsPastHero(!entry.isIntersecting);
      if (!entry.isIntersecting) setHasAppeared(true);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (robotStatus === "loading") return;
    const timer = setTimeout(() => setIsIntroduced(true), INTRO_DURATION);
    return () => clearTimeout(timer);
  }, [robotStatus]);

  useEffect(() => () => clearTimeout(busyTimer.current), []);

  const close = () => {
    buttonRef.current?.focus();
    setOpenPathname(null);
    // Setelah ditutup robot kembali santai, walaupun kursor atau fokus masih di tombol.
    setIsNoticed(false);
  };

  const ask = (topic: AssistantTopicId) => {
    setHistory((asked) => [...asked, topic]);
    setIsBusy(true);
    clearTimeout(busyTimer.current);
    busyTimer.current = setTimeout(() => setIsBusy(false), BUSY_DURATION);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && isOpen) close();
  };

  return (
    <div onKeyDown={handleKeyDown} className={isPastHero || isOpen ? undefined : "hidden"}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        onClick={() => (isOpen ? close() : setOpenPathname(pathname))}
        onPointerEnter={() => setIsNoticed(true)}
        onPointerLeave={() => setIsNoticed(false)}
        onFocus={(event) => setIsNoticed(event.currentTarget.matches(":focus-visible"))}
        onBlur={() => setIsNoticed(false)}
        className={cn(
          "fixed right-4 bottom-4 z-21 inline-flex items-center justify-center gap-2 rounded-[28px] text-note font-semibold tablet:right-6 tablet:text-base",
          isOpen &&
            "min-h-12 border-2 border-white bg-brand px-4.5 text-white tablet:bottom-6 tablet:min-h-15 tablet:gap-2.5 tablet:px-5.5",
          !isOpen && "size-14 border-2 border-white bg-ink text-white",
          !isOpen && !isRobotReady && "tablet:bottom-6",
          // Mulai tablet robotnya sendiri yang menjadi tombol.
          !isOpen &&
            isRobotReady &&
            "tablet:bottom-5 tablet:h-19 tablet:w-21 tablet:rounded-lg tablet:border-0 tablet:bg-transparent tablet:-outline-offset-3",
        )}
      >
        {isOpen ? (
          <>
            <CloseIcon className="size-5 flex-none tablet:size-6" />
            {assistant.closeLabel}
          </>
        ) : (
          <>
            {!isRobotReady && <ChatIcon className="size-6 flex-none" />}
            <span className="sr-only">{assistant.name}.</span>
            <span
              className={cn(
                "pointer-events-none absolute right-full mr-2 w-max max-w-46 rounded-lg border border-line bg-white px-3 py-2 text-left text-note leading-tight text-ink transition-opacity tablet:max-w-none",
                !hasBubble && "opacity-0",
              )}
            >
              {assistant.bubble}
            </span>
          </>
        )}
        {hasAppeared && hasRobot && (
          <RobotCanvas
            mode={isOpen ? openMode : closedMode}
            onReady={() => setRobotStatus("ready")}
            onFail={() => setRobotStatus("failed")}
            className={isOpen ? robotPlaces.panel : robotPlaces.button}
          />
        )}
      </button>
      {isOpen && (
        <AssistantPanel
          content={content}
          id={panelId}
          history={history}
          hasRobot={hasRobot}
          onAsk={ask}
          onReset={() => setHistory([])}
        />
      )}
    </div>
  );
}
