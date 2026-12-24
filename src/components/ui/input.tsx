import type { ComponentProps } from "react";
import { controlClass, Field } from "./field";

interface InputProps extends Omit<ComponentProps<"input">, "className"> {
  id: string;
  label: string;
}

export function Input({ label, ...props }: InputProps) {
  return (
    <Field id={props.id} label={label}>
      <input {...props} className={controlClass} />
    </Field>
  );
}
