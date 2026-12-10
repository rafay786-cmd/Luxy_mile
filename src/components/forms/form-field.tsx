import { useField, type FieldInputProps } from "formik";
import type { ReactElement } from "react";
import type { ContactFormValues } from "@/types/contact";

type Attributes = FieldInputProps<string> & {
  id: string;
  className: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
};

export function FormField({ name, label, optional, wide, children }: {
  name: Exclude<keyof ContactFormValues, "consent">;
  label: string;
  optional?: boolean;
  wide?: boolean;
  children: (props: Attributes) => ReactElement;
}) {
  const [field, { error: message }] = useField<string>(name);
  return (
    <div className={wide ? "field field--wide" : "field"}>
      <label htmlFor={name}>{label}{optional && <span> (optional)</span>}</label>
      {children({ ...field, id: name, className: "control", "aria-describedby": message ? `${name}-error` : undefined, "aria-invalid": !!message })}
      {message && <p id={`${name}-error`} className="field-error">{message}</p>}
    </div>
  );
}
