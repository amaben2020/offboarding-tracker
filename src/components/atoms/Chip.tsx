import type { ReactNode } from "react";

interface ChipProps {
  pressed: boolean;
  count: number;
  onClick: () => void;
  children: ReactNode;
}

export function Chip({ pressed, count, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      className="chip"
      aria-pressed={pressed}
      onClick={onClick}
    >
      {children} <span className="chip-count">{count}</span>
    </button>
  );
}
