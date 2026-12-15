import {
  CLEARANCES,
  type ClearanceKey,
  type Clearances,
} from "../../domain/employees";
import { ProgressBar } from "../atoms/ProgressBar";
import { ClearanceToggle } from "../molecules/ClearanceToggle";

interface ClearanceChecklistProps {
  clearances: Clearances;
  onToggle: (key: ClearanceKey, done: boolean) => void;
}

export function ClearanceChecklist({
  clearances,
  onToggle,
}: ClearanceChecklistProps) {
  const done = CLEARANCES.filter(({ key }) => clearances[key]).length;
  return (
    <fieldset className="checklist">
      <legend>
        <span>Clearance checklist</span>
        <span className="progress-text">
          {done} of {CLEARANCES.length} done
        </span>
      </legend>
      <ProgressBar
        value={done}
        max={CLEARANCES.length}
        label="Clearances done"
      />
      <ul>
        {CLEARANCES.map(({ key, label }) => (
          <li key={key}>
            <ClearanceToggle
              label={label}
              done={clearances[key]}
              onToggle={(isDone) => onToggle(key, isDone)}
            />
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
