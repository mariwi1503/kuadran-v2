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

/** Daftar keterangan dan nilainya. Data yang belum ada ditandai garis putus-putus. */
export function DetailList({ items, labelWidth = "regular" }: DetailListProps) {
  return (
    <dl className="border-b border-line-strong text-[19px]">
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(
            "grid gap-x-4 gap-y-1 border-t border-line-strong py-4.5",
            labelWidths[labelWidth],
          )}
        >
          <dt className="font-semibold">{item.label}</dt>
          <dd>
            {item.isPending ? (
              <span className="border-b-2 border-dashed border-field">{item.value}</span>
            ) : (
              item.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
