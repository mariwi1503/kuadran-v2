import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const sizes = {
  section: "text-section",
  statement: "text-statement",
  band: "text-band",
  minor: "text-minor",
  display: "text-display",
} as const;

interface HeadingProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: keyof typeof sizes;
  className?: string;
}

export function Heading({ children, as: Tag = "h2", size = "section", className }: HeadingProps) {
  return (
    <Tag className={cn("font-heading font-medium text-balance", sizes[size], className)}>
      {children}
    </Tag>
  );
}
