import type { Feature } from "@/content/types";
import { cn } from "@/lib/cn";

const columnCounts = {
  3: "mt-12 gap-x-10 desktop:grid-cols-3",
  4: "mt-13 gap-x-8 desktop:grid-cols-4",
} as const;

interface NumberedStepsProps {
  items: readonly Feature[];
  columns: keyof typeof columnCounts;
}

/** Langkah bernomor di latar merah. */
export function NumberedSteps({ items, columns }: NumberedStepsProps) {
  return (
    <ol className={cn("grid gap-y-8 tablet:grid-cols-2", columnCounts[columns])}>
      {items.map((item, index) => (
        <li key={item.title} className="border-t-2 border-white pt-6">
          <span
            aria-hidden="true"
            className="block font-heading text-figure-lg leading-none font-medium"
          >
            {index + 1}
          </span>
          <h3 className="mt-5 text-title leading-[1.3] font-semibold">{item.title}</h3>
          <p className="mt-1.5">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
