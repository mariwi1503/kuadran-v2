import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  light: "bg-white text-ink",
  brand: "bg-brand text-white",
  dark: "bg-graphite-light text-white",
} as const;

interface TeamBoxProps {
  children: ReactNode;
  tone?: keyof typeof tones;
}

export function TeamBox({ children, tone = "light" }: TeamBoxProps) {
  return (
    <div
      className={cn(
        "flex min-h-15 items-center rounded-sm px-4.5 py-3 text-body leading-[1.3] font-semibold tablet:min-h-21 tablet:justify-center tablet:px-3 tablet:text-center tablet:text-base desktop:px-4.5 desktop:text-body",
        tones[tone],
      )}
    >
      {children}
    </div>
  );
}
