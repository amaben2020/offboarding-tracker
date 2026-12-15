import type { Status } from "../../domain/employees";
import { statusClass } from "../../domain/format";
import { Badge } from "../atoms/Badge";

interface StatusBadgesProps {
  status: Status;
  overdue: boolean;
}

export function StatusBadges({ status, overdue }: StatusBadgesProps) {
  return (
    <>
      <Badge tone={statusClass(status)}>{status}</Badge>
      {overdue && (
        <Badge
          tone="badge-overdue"
          title="Last working day has passed and the exit is not closed"
        >
          Overdue
        </Badge>
      )}
    </>
  );
}
