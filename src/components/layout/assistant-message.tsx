import { RichText } from "@/components/shared/rich-text";
import { assistant } from "@/content/assistant";
import type { RichText as RichTextValue } from "@/content/types";
import { cn } from "@/lib/cn";

interface AssistantMessageProps {
  value: RichTextValue;
  isUser?: boolean;
}

export function AssistantMessage({ value, isUser = false }: AssistantMessageProps) {
  return (
    <p
      className={cn(
        "max-w-[88%] rounded-sm px-3.5 py-2.5 text-[15px] leading-[1.5]",
        isUser ? "justify-self-end bg-white text-ink" : "justify-self-start bg-graphite-light",
      )}
    >
      {isUser && <span className="sr-only">{assistant.userLabel} </span>}
      <RichText value={value} />
    </p>
  );
}
