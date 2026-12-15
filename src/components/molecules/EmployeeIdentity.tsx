import type { Employee } from "../../domain/employees";
import { formatDate } from "../../domain/format";
import { Avatar } from "../atoms/Avatar";

export function EmployeeIdentity({ employee }: { employee: Employee }) {
  return (
    <div className="identity">
      <Avatar name={employee.name} />
      <div>
        <h3>{employee.name}</h3>
        <p className="meta">
          {employee.department} · {employee.exitType}
        </p>
        <p className="meta">
          Last working day{" "}
          <strong>{formatDate(employee.lastWorkingDay)}</strong>
        </p>
      </div>
    </div>
  );
}
