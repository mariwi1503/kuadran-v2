import type { ReactNode } from "react";

interface AccordionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  return (
    <details open={defaultOpen} className="group border-t border-line-strong">
      <summary className="flex min-h-19 cursor-pointer list-none items-center justify-between gap-6 text-lead leading-[1.35] font-semibold tablet:text-title [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="size-5 flex-none text-brand-text group-open:rotate-45"
        >
          <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="2.5" fill="none" />
        </svg>
      </summary>
      <p className="pb-7 text-body leading-[1.6] tablet:pr-11">{children}</p>
    </details>
  );
}
