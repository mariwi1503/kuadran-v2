import type { Feature } from "@/content/types";
import { cn } from "@/lib/cn";

const tones = {
  light: { item: "border-t-2", line: "border-ink", description: undefined },
  dark: { item: "border-t", line: "border-line-dark", description: "text-soft-dark" },
} as const;

interface FeatureGridProps {
  items: readonly Feature[];
  tone?: keyof typeof tones;
}

export function FeatureGrid({ items, tone = "light" }: FeatureGridProps) {
  return (
    <div className="mt-13 grid tablet:grid-cols-2 tablet:gap-x-10 tablet:gap-y-5 desktop:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          className={cn(
            "py-4.5 tablet:py-6",
            tones[tone].item,
            item.isHighlighted ? "border-brand" : tones[tone].line,
          )}
        >
          <h3
            className={cn(
              "text-[23px] leading-[1.3] font-semibold",
              item.isHighlighted && "text-brand-text",
            )}
          >
            {item.title}
          </h3>
          <p className={cn("mt-1.5", tones[tone].description)}>{item.description}</p>
        </div>
      ))}
    </div>
  );
}
