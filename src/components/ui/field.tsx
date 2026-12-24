import type { ReactNode } from "react";

/** Gaya yang sama untuk input, select, dan textarea. */
export const controlClass =
  "min-h-13 w-full rounded-sm border-[1.5px] border-field bg-white px-3.5 py-3 text-base leading-[normal] text-ink";

interface FieldProps {
  id: string;
  label: string;
  children: ReactNode;
}

export function Field({ id, label, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-semibold">
        {label}
      </label>
      {children}
    </div>
  );
}
