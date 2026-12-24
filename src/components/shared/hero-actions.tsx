import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface HeroActionsProps {
  children: ReactNode;
  className?: string;
}

/** Tombol dan tautan hero. Di tablet bertumpuk karena teksnya hanya memakai separuh layar. */
export function HeroActions({ children, className }: HeroActionsProps) {
  return (
    <div
      className={cn(
        "pointer-events-auto flex flex-wrap items-center gap-x-7 gap-y-4 tablet:flex-col tablet:flex-nowrap tablet:items-start tablet:gap-2.5 desktop:flex-row desktop:flex-wrap desktop:items-center desktop:gap-x-7 desktop:gap-y-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
