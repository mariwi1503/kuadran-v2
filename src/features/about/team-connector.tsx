import { cn } from "@/lib/cn";

const directions = {
  down: "mx-auto h-8 w-0.5",
  /** Dari tengah kolom pertama ke tengah kolom terakhir. */
  across: "mx-[calc(12.5%-4px)] h-0.5",
} as const;

/** Garis penghubung bagan. Di smartphone bagannya menjadi daftar, jadi garisnya hilang. */
export function TeamConnector({ direction = "down" }: { direction?: keyof typeof directions }) {
  return (
    <span
      aria-hidden="true"
      className={cn("hidden bg-art-gray tablet:block", directions[direction])}
    />
  );
}
