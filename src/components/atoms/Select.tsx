import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: readonly string[];
  placeholderOption?: string;
  entry?: boolean;
}

export function Select({
  options,
  placeholderOption,
  entry = false,
  ...props
}: SelectProps) {
  return (
    <select className={entry ? "input" : undefined} {...props}>
      {placeholderOption !== undefined && (
        <option value="">{placeholderOption}</option>
      )}
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
