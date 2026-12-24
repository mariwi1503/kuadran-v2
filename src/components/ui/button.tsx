import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-brand text-white",
  dark: "bg-ink text-white",
  inverse: "bg-white text-brand-inverse",
  light: "bg-white text-ink",
  outline: "border-[1.5px] border-ink text-ink",
} as const;

const sizes = {
  compact: "min-h-12 px-4 desktop:px-5.5",
  block: "min-h-13 w-full px-5.5",
  regular: "min-h-12 px-6 text-base",
  small: "min-h-13 px-6",
  medium: "min-h-13.5 px-6.5 text-[17px]",
  large: "min-h-14 px-7 text-[17px]",
} as const;

interface ButtonStyle {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

type ButtonProps = ButtonStyle &
  (
    ({ href: string } & ComponentProps<typeof Link>) | ({ href?: never } & ComponentProps<"button">)
  );

/** Menjadi tautan kalau diberi href, selain itu tombol biasa. */
export function Button({ variant = "primary", size = "large", className, ...props }: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-sm font-semibold no-underline",
    variants[variant],
    sizes[size],
    className,
  );

  return props.href === undefined ? (
    <button type="button" {...props} className={classes} />
  ) : (
    <Link {...props} className={classes} />
  );
}
