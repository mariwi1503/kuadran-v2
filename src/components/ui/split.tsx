import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const gaps = { regular: "gap-y-8", tight: "gap-y-5" } as const;

interface SplitProps {
  aside: ReactNode;
  children: ReactNode;
  /** Jarak judul ke isi saat bertumpuk. */
  gap?: keyof typeof gaps;
}

/** Judul di kiri dan isi di kanan. Bertumpuk di tablet dan smartphone. */
export function Split({ aside, children, gap = "regular" }: SplitProps) {
  return (
    <div className={cn("grid items-start gap-x-18 desktop:grid-cols-[5fr_7fr]", gaps[gap])}>
      <div>{aside}</div>
      <div>{children}</div>
    </div>
  );
}
