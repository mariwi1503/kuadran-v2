import { RichText } from "@/components/shared/rich-text";
import type { RichText as RichTextValue } from "@/content/types";
import { cn } from "@/lib/cn";

interface AssistantMessageProps {
  value: RichTextValue;
  /** Diisi untuk pesan pengunjung. Hanya dibacakan pembaca layar. */
  userLabel?: string;
}

export function AssistantMessage({ value, userLabel }: AssistantMessageProps) {
  return (
    <p
      className={cn(
        "max-w-[88%] rounded-sm px-3.5 py-2.5 text-note leading-[1.5]",
        userLabel ? "justify-self-end bg-white text-ink" : "justify-self-start bg-graphite-light",
      )}
    >
      {userLabel && <span className="sr-only">{userLabel} </span>}
      <RichText value={value} />
    </p>
  );
}
