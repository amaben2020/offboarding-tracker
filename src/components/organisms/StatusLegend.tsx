import { STATUS } from "../../domain/employees";
import { statusClass } from "../../domain/format";
import { StatusDot } from "../atoms/StatusDot";

const ROWS = [
  {
    tone: statusClass(STATUS.NOT_STARTED),
    label: STATUS.NOT_STARTED,
    rule: "no clearances done",
  },
  {
    tone: statusClass(STATUS.IN_PROGRESS),
    label: STATUS.IN_PROGRESS,
    rule: "some done",
  },
  {
    tone: statusClass(STATUS.READY_FOR_FINAL_PAY),
    label: STATUS.READY_FOR_FINAL_PAY,
    rule: "all 6 done",
  },
  {
    tone: statusClass(STATUS.CLOSED),
    label: STATUS.CLOSED,
    rule: "final pay amount and date saved",
  },
  {
    tone: "badge-overdue",
    label: "Overdue",
    rule: "last day passed, not closed",
  },
];

export function StatusLegend() {
  return (
    <div className="legend">
      <h3>How status works</h3>
      <ol>
        {ROWS.map(({ tone, label, rule }) => (
          <li key={label}>
            <StatusDot tone={tone} />
            <b>{label}</b>: {rule}
          </li>
        ))}
      </ol>
    </div>
  );
}
