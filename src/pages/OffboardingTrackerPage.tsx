import { useCallback, useMemo, useState } from "react";
import {
  byLastWorkingDay,
  createEmployee,
  departmentsOf,
  matchesFilters,
  summarize,
  todayISO,
  type ClearanceKey,
  type Employee,
  type EmployeeDetails,
  type FinalPay,
  type Filters,
} from "../domain/employees";
import { useEmployees } from "../hooks/useEmployees";
import { useToast } from "../hooks/useToast";
import { DashboardStats } from "../components/organisms/DashboardStats";
import { EmployeeForm } from "../components/organisms/EmployeeForm";
import { EmployeeList } from "../components/organisms/EmployeeList";
import { FilterBar } from "../components/organisms/FilterBar";
import { StatusLegend } from "../components/organisms/StatusLegend";
import { Toast } from "../components/organisms/Toast";
import { TrackerTemplate } from "../components/templates/TrackerTemplate";

const NO_FILTERS: Filters = { status: "", department: "", search: "" };

export function OffboardingTrackerPage() {
  const { employees, dispatch, saveFailed } = useEmployees();
  const { message, visible, showToast } = useToast();
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const today = todayISO();

  const departments = useMemo(() => departmentsOf(employees), [employees]);
  const summary = useMemo(
    () => summarize(employees, today),
    [employees, today],
  );
  // A department can disappear after an edit; treat a stale choice as "All".
  const activeFilters = useMemo(
    () =>
      departments.includes(filters.department)
        ? filters
        : { ...filters, department: "" },
    [filters, departments],
  );
  const visibleEmployees = useMemo(
    () =>
      employees
        .filter((e) => matchesFilters(e, activeFilters))
        .sort(byLastWorkingDay),
    [employees, activeFilters],
  );
  const editing = useMemo(
    () => employees.find((employee) => employee.id === editingId) ?? null,
    [employees, editingId],
  );

  const handleSubmitDetails = useCallback(
    (details: EmployeeDetails) => {
      if (editingId) {
        dispatch({ type: "detailsUpdated", id: editingId, details });
        setEditingId(null);
        showToast(`${details.name.trim()} updated`);
      } else {
        dispatch({ type: "added", employee: createEmployee(details) });
        showToast(`${details.name.trim()} added`);
      }
    },
    [dispatch, editingId, showToast],
  );

  const handleToggleClearance = useCallback(
    (id: string, key: ClearanceKey, done: boolean) =>
      dispatch({ type: "clearanceSet", id, key, done }),
    [dispatch],
  );

  const handleSaveFinalPay = useCallback(
    (employee: Employee, finalPay: FinalPay) => {
      dispatch({ type: "finalPaySaved", id: employee.id, finalPay });
      showToast(`Final pay saved for ${employee.name}`);
    },
    [dispatch, showToast],
  );

  const handleEdit = useCallback(
    (employee: Employee) => setEditingId(employee.id),
    [],
  );
  const handleCancelEdit = useCallback(() => setEditingId(null), []);
  const handleFilterChange = useCallback(
    (patch: Partial<Filters>) =>
      setFilters((current) => ({ ...current, ...patch })),
    [],
  );

  return (
    <TrackerTemplate
      banner={
        saveFailed && (
          <p className="warning" role="alert">
            Changes could not be saved in this browser (storage may be full or
            blocked). They will be lost on refresh.
          </p>
        )
      }
      summary={<DashboardStats summary={summary} />}
      sidebar={
        <>
          <h2>{editing ? `Edit ${editing.name}` : "Add employee"}</h2>
          <p className="hint">Fill in the yellow boxes.</p>
          <EmployeeForm
            key={editingId ?? "new"}
            editing={editing}
            departments={departments}
            onSubmit={handleSubmitDetails}
            onCancel={handleCancelEdit}
          />
          <StatusLegend />
        </>
      }
      main={
        <>
          <div className="list-header">
            <h2>Exits</h2>
            {employees.length > 0 && (
              <span className="result-count">
                Showing {visibleEmployees.length} of {employees.length}
              </span>
            )}
          </div>
          <FilterBar
            filters={activeFilters}
            byStatus={summary.byStatus}
            total={summary.totalExits}
            departments={departments}
            onChange={handleFilterChange}
          />
          <EmployeeList
            employees={visibleEmployees}
            totalCount={employees.length}
            today={today}
            onToggleClearance={handleToggleClearance}
            onSaveFinalPay={handleSaveFinalPay}
            onEdit={handleEdit}
          />
        </>
      }
      overlay={<Toast message={message} visible={visible} />}
    />
  );
}
