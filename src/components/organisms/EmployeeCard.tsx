import { memo } from "react";
import {
  getStatus,
  isOverdue,
  type ClearanceKey,
  type Employee,
  type FinalPay,
} from "../../domain/employees";
import { statusClass } from "../../domain/format";
import { Button } from "../atoms/Button";
import { EmployeeIdentity } from "../molecules/EmployeeIdentity";
import { StatusBadges } from "../molecules/StatusBadges";
import { ClearanceChecklist } from "./ClearanceChecklist";
import { FinalPayForm } from "./FinalPayForm";

export interface EmployeeCardHandlers {
  onToggleClearance: (id: string, key: ClearanceKey, done: boolean) => void;
  onSaveFinalPay: (employee: Employee, finalPay: FinalPay) => void;
  onEdit: (employee: Employee) => void;
}

interface EmployeeCardProps extends EmployeeCardHandlers {
  employee: Employee;
  today: string;
}

// Memoised: the reducer only replaces the employee that changed, and the handlers
// are stable, so ticking one clearance re-renders one card instead of the whole list.
export const EmployeeCard = memo(function EmployeeCard({
  employee,
  today,
  onToggleClearance,
  onSaveFinalPay,
  onEdit,
}: EmployeeCardProps) {
  const status = getStatus(employee);
  return (
    <article className={`employee ${statusClass(status)}`}>
      <header className="employee-header">
        <EmployeeIdentity employee={employee} />
        <div className="badges">
          <StatusBadges status={status} overdue={isOverdue(employee, today)} />
          <Button variant="ghost" onClick={() => onEdit(employee)}>
            Edit
          </Button>
        </div>
      </header>
      <ClearanceChecklist
        clearances={employee.clearances}
        onToggle={(key, done) => onToggleClearance(employee.id, key, done)}
      />
      <FinalPayForm
        finalPay={employee.finalPay}
        onSave={(finalPay) => onSaveFinalPay(employee, finalPay)}
      />
    </article>
  );
});
