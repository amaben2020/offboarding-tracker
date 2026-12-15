import { STATUSES, type Status } from "../../domain/employees";
import { Chip } from "../atoms/Chip";

interface StatusChipsProps {
  selected: Status | "";
  byStatus: Record<Status, number>;
  total: number;
  onSelect: (status: Status | "") => void;
}

export function StatusChips({
  selected,
  byStatus,
  total,
  onSelect,
}: StatusChipsProps) {
  return (
    <div className="chips" role="group" aria-label="Filter by status">
      <Chip
        pressed={selected === ""}
        count={total}
        onClick={() => onSelect("")}
      >
        All
      </Chip>
      {STATUSES.map((status) => (
        <Chip
          key={status}
          pressed={selected === status}
          count={byStatus[status]}
          onClick={() => onSelect(status)}
        >
          {status}
        </Chip>
      ))}
    </div>
  );
}
