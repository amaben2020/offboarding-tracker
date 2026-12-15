import { forwardRef, type InputHTMLAttributes } from "react";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Yellow styling marks a value HR types in by hand. */
  entry?: boolean;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput({ entry = false, className = "", ...props }, ref) {
    return (
      <input
        ref={ref}
        className={`${entry ? "input" : ""} ${className}`.trim()}
        {...props}
      />
    );
  },
);
