import type { ComponentProps } from "react";
import { controlClass, Field } from "./field";

interface TextareaProps extends Omit<ComponentProps<"textarea">, "className"> {
  id: string;
  label: string;
}

export function Textarea({ label, ...props }: TextareaProps) {
  return (
    <Field id={props.id} label={label}>
      <textarea {...props} className={controlClass} />
    </Field>
  );
}
