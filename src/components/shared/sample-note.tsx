import { cn } from "@/lib/cn";

const tones = {
  subtle: "text-subtle",
  muted: "text-muted",
  inherit: undefined,
} as const;

interface SampleNoteProps {
  isSample: boolean | undefined;
  note: string;
  /** "inherit" untuk latar berwarna, supaya mengikuti warna teks bagiannya. */
  tone?: keyof typeof tones;
}

/** Tanda bahwa isi bagian ini belum asli. Hilang sendiri saat isSample di content dihapus. */
export function SampleNote({ isSample, note, tone = "subtle" }: SampleNoteProps) {
  if (!isSample) return null;
  return <p className={cn("mt-4 text-[15px]", tones[tone])}>{note}</p>;
}
