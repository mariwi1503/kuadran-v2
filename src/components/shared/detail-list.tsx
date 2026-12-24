import type { DetailItem } from "@/content/types";
import { cn } from "@/lib/cn";

const labelWidths = {
  regular: "tablet:grid-cols-[200px_minmax(0,1fr)]",
  wide: "tablet:grid-cols-[260px_minmax(0,1fr)]",
} as const;

interface DetailListProps {
  items: readonly DetailItem[];
  labelWidth?: keyof typeof labelWidths;
}

/** Daftar keterangan dan nilainya. Baris yang datanya belum ada tidak ditampilkan. */
export function DetailList({ items, labelWidth = "regular" }: DetailListProps) {
  const visibleItems = items.filter((item) => !item.isPending);

  return (
    <dl className="border-b border-line-strong text-lead">
      {visibleItems.map((item) => (
        <div
          key={item.label}
          className={cn(
            "grid gap-x-4 gap-y-1 border-t border-line-strong py-4.5",
            labelWidths[labelWidth],
          )}
        >
          <dt className="font-semibold">{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
