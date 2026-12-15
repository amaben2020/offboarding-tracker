// Domain rules for an offboarding record. No React, DOM or storage code here.

export const EXIT_TYPES = [
  "Resignation",
  "Termination",
  "End of Contract",
  "Other",
] as const;
export type ExitType = (typeof EXIT_TYPES)[number];

export const CLEARANCES = [
  { key: "handover", label: "Handover" },
  { key: "manager", label: "Manager" },
  { key: "it", label: "IT" },
  { key: "admin", label: "Admin" },
  { key: "finance", label: "Finance" },
  { key: "hr", label: "HR" },
] as const;
export type ClearanceKey = (typeof CLEARANCES)[number]["key"];
export type Clearances = Record<ClearanceKey, boolean>;

export const STATUS = {
  NOT_STARTED: "Not Started",
  IN_PROGRESS: "In Progress",
  READY_FOR_FINAL_PAY: "Ready for Final Pay",
  CLOSED: "Closed",
} as const;
export type Status = (typeof STATUS)[keyof typeof STATUS];
export const STATUSES: Status[] = Object.values(STATUS);

export interface FinalPay {
  amount: number | null;
  payDate: string;
}

export interface EmployeeDetails {
  name: string;
  department: string;
  exitType: ExitType;
  lastWorkingDay: string;
}

export interface Employee extends EmployeeDetails {
  id: string;
  clearances: Clearances;
  finalPay: FinalPay;
  createdAt: string;
}

export interface Filters {
  status: Status | "";
  department: string;
  search: string;
}

export interface Summary {
  totalExits: number;
  fullyCleared: number;
  overdue: number;
  totalFinalPay: number;
  byStatus: Record<Status, number>;
}

function emptyClearances(): Clearances {
  return Object.fromEntries(
    CLEARANCES.map(({ key }) => [key, false]),
  ) as Clearances;
}

function newId(): string {
  return (
    crypto.randomUUID?.() ??
    `${Date.now()}-${Math.random().toString(16).slice(2)}`
  );
}

export function isExitType(value: unknown): value is ExitType {
  return EXIT_TYPES.includes(value as ExitType);
}

// Builds the fields explicitly: spreading a whole Employee in here would carry a
// stale copy of its clearances and final pay into an edit.
export function cleanDetails(details: EmployeeDetails): EmployeeDetails {
  return {
    name: details.name.trim(),
    department: details.department.trim(),
    exitType: details.exitType,
    lastWorkingDay: details.lastWorkingDay,
  };
}

export function createEmployee(details: EmployeeDetails): Employee {
  return {
    ...cleanDetails(details),
    id: newId(),
    clearances: emptyClearances(),
    finalPay: { amount: null, payDate: "" },
    createdAt: new Date().toISOString(),
  };
}

// Number("") and Number(null) are 0, which would make a blank amount look paid.
export function parseAmount(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const amount = Number(value);
  return Number.isFinite(amount) && amount >= 0 ? amount : null;
}

// Records come back from localStorage, which a user or an older version may
// have left incomplete, so fill in anything missing instead of crashing.
export function normalizeEmployee(raw: unknown): Employee {
  const record = (raw ?? {}) as Partial<Record<keyof Employee, unknown>>;
  const storedClearances = (record.clearances ?? {}) as Partial<
    Record<ClearanceKey, unknown>
  >;
  const storedFinalPay = (record.finalPay ?? {}) as Partial<
    Record<keyof FinalPay, unknown>
  >;

  const clearances = emptyClearances();
  for (const { key } of CLEARANCES)
    clearances[key] = storedClearances[key] === true;

  return {
    id: typeof record.id === "string" && record.id ? record.id : newId(),
    name: String(record.name ?? ""),
    department: String(record.department ?? ""),
    exitType: isExitType(record.exitType) ? record.exitType : "Other",
    lastWorkingDay: String(record.lastWorkingDay ?? ""),
    clearances,
    finalPay: {
      amount: parseAmount(storedFinalPay.amount),
      payDate: String(storedFinalPay.payDate ?? ""),
    },
    createdAt:
      typeof record.createdAt === "string"
        ? record.createdAt
        : new Date().toISOString(),
  };
}

export function clearedCount(employee: Employee): number {
  return CLEARANCES.filter(({ key }) => employee.clearances[key]).length;
}

export function isFullyCleared(employee: Employee): boolean {
  return clearedCount(employee) === CLEARANCES.length;
}

export function hasFinalPay(employee: Employee): boolean {
  return employee.finalPay.amount !== null && employee.finalPay.payDate !== "";
}

export function getStatus(employee: Employee): Status {
  const done = clearedCount(employee);
  if (done === 0) return STATUS.NOT_STARTED;
  if (done < CLEARANCES.length) return STATUS.IN_PROGRESS;
  return hasFinalPay(employee) ? STATUS.CLOSED : STATUS.READY_FOR_FINAL_PAY;
}

// Local calendar date as YYYY-MM-DD. toISOString() would give the UTC date,
// which is a day behind in Lagos between midnight and 1am.
export function todayISO(now = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function isOverdue(employee: Employee, today = todayISO()): boolean {
  return (
    employee.lastWorkingDay !== "" &&
    employee.lastWorkingDay < today &&
    getStatus(employee) !== STATUS.CLOSED
  );
}

export function summarize(employees: Employee[], today = todayISO()): Summary {
  const byStatus = Object.fromEntries(
    STATUSES.map((status) => [status, 0]),
  ) as Record<Status, number>;
  for (const employee of employees) byStatus[getStatus(employee)] += 1;
  return {
    totalExits: employees.length,
    fullyCleared: employees.filter(isFullyCleared).length,
    overdue: employees.filter((employee) => isOverdue(employee, today)).length,
    totalFinalPay: employees.reduce(
      (sum, e) => sum + (e.finalPay.amount ?? 0),
      0,
    ),
    byStatus,
  };
}

export function matchesFilters(
  employee: Employee,
  { status, department, search }: Filters,
): boolean {
  if (status && getStatus(employee) !== status) return false;
  if (department && employee.department !== department) return false;
  const term = search.trim().toLowerCase();
  if (
    term &&
    !`${employee.name} ${employee.department}`.toLowerCase().includes(term)
  )
    return false;
  return true;
}

export function departmentsOf(employees: Employee[]): string[] {
  return [...new Set(employees.map((e) => e.department).filter(Boolean))].sort(
    (a, b) => a.localeCompare(b),
  );
}

export function byLastWorkingDay(a: Employee, b: Employee): number {
  return a.lastWorkingDay.localeCompare(b.lastWorkingDay);
}
