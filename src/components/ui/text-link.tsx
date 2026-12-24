import type { ComponentProps } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

/** Tautan bergaris bawah dengan bidang sentuh minimal 44px. */
export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={cn(
        "inline-flex min-h-11 items-center underline underline-offset-[6px]",
        className,
      )}
    />
  );
}
