import type { Result } from "@/content/types";
import { cn } from "@/lib/cn";

const variants = {
  regular: {
    text: "mt-5.5 leading-[1.6]",
    value: "text-[30px] leading-[1.2] tablet:text-[27px] desktop:text-[38px]",
  },
  lead: {
    text: "mt-4.5 leading-[1.5]",
    value: "text-[30px] leading-[1.25] tablet:text-[27px] desktop:text-[38px]",
  },
  card: { text: "mt-4.5 leading-[1.5]", value: "text-[30px] leading-[1.25]" },
} as const;

interface CaseResultProps extends Result {
  variant?: keyof typeof variants;
}

/** Angka hasil proyek dengan keterangannya. */
export function CaseResult({ value, label, variant = "regular" }: CaseResultProps) {
  const styles = variants[variant];
  return (
    <p className={cn("text-lg", styles.text)}>
      <strong className={cn("block font-heading font-medium text-brand", styles.value)}>
        {value}
      </strong>
      {label}
    </p>
  );
}
