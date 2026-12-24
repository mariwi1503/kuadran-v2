import Link from "next/link";
import type { RichText as RichTextValue } from "@/content/types";

/** Menampilkan teks dari content yang mungkin berisi tautan. */
export function RichText({ value }: { value: RichTextValue }) {
  if (typeof value === "string") return value;
  return value.map((part) =>
    typeof part === "string" ? (
      part
    ) : (
      <Link key={part.href} href={part.href} className="font-semibold underline underline-offset-4">
        {part.label}
      </Link>
    ),
  );
}
