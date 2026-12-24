import type { ComponentProps } from "react";
import { controlClass, Field } from "./field";

interface SelectProps extends Omit<ComponentProps<"select">, "className" | "children"> {
  id: string;
  label: string;
  options: readonly string[];
}

export function Select({ label, options, ...props }: SelectProps) {
  return (
    <Field id={props.id} label={label}>
      <select {...props} className={controlClass}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Field>
  );
}
