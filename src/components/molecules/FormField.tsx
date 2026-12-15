import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  children: ReactNode;
}

/** Wrapping the control in its label ties them together without needing ids. */
export function FormField({ label, children }: FormFieldProps) {
  return (
    <label>
      {label}
      {children}
    </label>
  );
}
