import type { Employee } from "../../domain/employees";
import { EmployeeCard, type EmployeeCardHandlers } from "./EmployeeCard";

interface EmployeeListProps extends EmployeeCardHandlers {
  employees: Employee[];
  totalCount: number;
  today: string;
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="empty">
      <p className="empty-title">{title}</p>
      <p>{body}</p>
    </div>
  );
}

export function EmployeeList({
  employees,
  totalCount,
  today,
  ...handlers
}: EmployeeListProps) {
  if (totalCount === 0) {
    return (
      <EmptyState
        title="No exits recorded yet"
        body="Add the first employee with the form to start tracking clearances and final pay."
      />
    );
  }
  if (employees.length === 0) {
    return (
      <EmptyState
        title="No employees match these filters"
        body="Try another status or department, or clear the search."
      />
    );
  }
  return (
    <div className="employee-list">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          today={today}
          {...handlers}
        />
      ))}
    </div>
  );
}
