import { normalizeEmployee, type Employee } from "./employees";

const STORAGE_KEY = "offboarding-tracker.employees.v1";

// Private browsing or blocked storage can make localStorage throw, and the
// saved JSON can be corrupt. Either way the app starts empty instead of crashing.
export function loadEmployees(): Employee[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(normalizeEmployee) : [];
  } catch {
    return [];
  }
}

export function saveEmployees(employees: Employee[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    return true;
  } catch {
    return false;
  }
}
