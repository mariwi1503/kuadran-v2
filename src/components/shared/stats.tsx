import type { Result } from "@/content/types";
import { cn } from "@/lib/cn";

const sizes = {
  regular: "text-brand-text",
  large: "text-brand",
} as const;

interface StatsProps {
  items: readonly Result[];
  size?: keyof typeof sizes;
}

export function Stats({ items, size = "regular" }: StatsProps) {
  return (
    <div className="grid gap-5.5 tablet:grid-cols-3 tablet:gap-x-7 tablet:gap-y-8 desktop:gap-x-8">
      {items.map((item) => (
        <p
          key={item.value}
          className="grid grid-cols-[122px_minmax(0,1fr)] items-center text-base leading-[1.45] tablet:block tablet:text-body tablet:leading-[1.6] desktop:text-lead"
        >
          <strong
            className={cn(
              "block font-heading text-figure-lg leading-[1.2] font-medium",
              sizes[size],
            )}
          >
            {item.value}
          </strong>
          {item.label}
        </p>
      ))}
    </div>
  );
}
