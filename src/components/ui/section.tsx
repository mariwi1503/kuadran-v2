import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";

const tones = {
  white: "bg-white",
  mist: "bg-mist",
  graphite: "bg-graphite text-white",
  brand: "bg-brand text-white",
  brandDark: "bg-brand-dark text-white",
} as const;

/** Jarak atas dan bawah di desktop. Di tablet dan smartphone semuanya sama. */
const spacings = {
  strip: "desktop:py-10",
  compact: "desktop:py-18",
  regular: "desktop:py-18.5",
  listing: "desktop:pt-18 desktop:pb-28",
  roomy: "desktop:py-24",
  spacious: "desktop:py-26",
} as const;

interface SectionProps {
  children: ReactNode;
  id?: string;
  tone?: keyof typeof tones;
  spacing?: keyof typeof spacings;
}

export function Section({ children, id, tone = "white", spacing = "regular" }: SectionProps) {
  return (
    <section id={id} className={cn("px-6 py-17 tablet:py-22", tones[tone], spacings[spacing])}>
      <Container>{children}</Container>
    </section>
  );
}
