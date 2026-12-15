import { Pill } from "../atoms/Pill";

interface ClearanceToggleProps {
  label: string;
  done: boolean;
  onToggle: (done: boolean) => void;
}

export function ClearanceToggle({
  label,
  done,
  onToggle,
}: ClearanceToggleProps) {
  return (
    <label className={`clearance ${done ? "is-done" : ""}`}>
      <input
        type="checkbox"
        checked={done}
        onChange={(event) => onToggle(event.target.checked)}
      />
      <span className="clearance-label">{label}</span>
      <Pill done={done} />
    </label>
  );
}
