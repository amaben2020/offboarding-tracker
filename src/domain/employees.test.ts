import { describe, expect, it } from "vitest";
import {
  CLEARANCES,
  STATUS,
  createEmployee,
  getStatus,
  isOverdue,
  matchesFilters,
  normalizeEmployee,
  summarize,
  todayISO,
  type Employee,
} from "./employees";

function employee(overrides: Partial<Employee> = {}): Employee {
  return {
    ...createEmployee({
      name: " Ada Obi ",
      department: "Finance",
      exitType: "Resignation",
      lastWorkingDay: "2026-12-01",
    }),
    ...overrides,
  };
}

function clearAll(emp: Employee): Employee {
  for (const { key } of CLEARANCES) emp.clearances[key] = true;
  return emp;
}

const NO_FILTERS = { status: "", department: "", search: "" } as const;

describe("status", () => {
  it("starts Not Started with trimmed details", () => {
    const emp = employee();
    expect(emp.name).toBe("Ada Obi");
    expect(getStatus(emp)).toBe(STATUS.NOT_STARTED);
  });

  it("moves through each stage", () => {
    const emp = employee();
    emp.clearances.it = true;
    expect(getStatus(emp)).toBe(STATUS.IN_PROGRESS);
    clearAll(emp);
    expect(getStatus(emp)).toBe(STATUS.READY_FOR_FINAL_PAY);
    emp.finalPay = { amount: 250000, payDate: "2026-12-28" };
    expect(getStatus(emp)).toBe(STATUS.CLOSED);
  });

  it("does not close an uncleared exit just because final pay is saved", () => {
    const emp = employee({ finalPay: { amount: 1000, payDate: "2026-12-28" } });
    emp.clearances.hr = true;
    expect(getStatus(emp)).toBe(STATUS.IN_PROGRESS);
  });

  it("counts a zero final pay as recorded", () => {
    const emp = clearAll(
      employee({ finalPay: { amount: 0, payDate: "2026-12-28" } }),
    );
    expect(getStatus(emp)).toBe(STATUS.CLOSED);
  });
});

describe("overdue and dates", () => {
  it("flags only when the last day has passed and the exit is open", () => {
    const emp = employee({ lastWorkingDay: "2026-12-10" });
    expect(isOverdue(emp, "2026-12-15")).toBe(true);
    expect(isOverdue(emp, "2026-12-10")).toBe(false);
    clearAll(emp).finalPay = { amount: 5, payDate: "2026-12-20" };
    expect(isOverdue(emp, "2026-12-15")).toBe(false);
  });

  it("uses the local date, not UTC", () => {
    expect(todayISO(new Date(2026, 0, 5, 0, 30))).toBe("2026-01-05");
  });
});

describe("summarize", () => {
  it("counts exits, cleared, overdue, pay and statuses", () => {
    const a = clearAll(
      employee({ finalPay: { amount: 100.5, payDate: "2026-12-20" } }),
    );
    const b = employee();
    const summary = summarize([a, b], "2026-12-15");
    expect(summary).toMatchObject({
      totalExits: 2,
      fullyCleared: 1,
      overdue: 1,
      totalFinalPay: 100.5,
    });
    expect(summary.byStatus[STATUS.CLOSED]).toBe(1);
    expect(summary.byStatus[STATUS.NOT_STARTED]).toBe(1);
  });

  it("handles an empty list", () => {
    expect(summarize([], "2026-12-15")).toMatchObject({
      totalExits: 0,
      fullyCleared: 0,
      totalFinalPay: 0,
    });
  });
});

describe("filters", () => {
  it("combine status, department and search", () => {
    const emp = employee();
    expect(matchesFilters(emp, NO_FILTERS)).toBe(true);
    expect(matchesFilters(emp, { ...NO_FILTERS, status: STATUS.CLOSED })).toBe(
      false,
    );
    expect(matchesFilters(emp, { ...NO_FILTERS, department: "IT" })).toBe(
      false,
    );
    expect(matchesFilters(emp, { ...NO_FILTERS, search: "ada" })).toBe(true);
    expect(matchesFilters(emp, { ...NO_FILTERS, search: "zz" })).toBe(false);
  });
});

describe("normalizeEmployee", () => {
  it("repairs partial stored records", () => {
    const emp = normalizeEmployee({
      name: "Tolu",
      clearances: { it: true },
      finalPay: { amount: "500" },
    });
    expect(emp.exitType).toBe("Other");
    expect(emp.clearances.it).toBe(true);
    expect(emp.clearances.hr).toBe(false);
    expect(emp.finalPay).toEqual({ amount: 500, payDate: "" });
    expect(emp.id).toBeTruthy();
  });

  it.each(["", null, undefined, "abc", -5])(
    "does not treat stored amount %j as paid",
    (amount) => {
      const emp = normalizeEmployee({
        finalPay: { amount, payDate: "2026-12-20" },
      });
      expect(emp.finalPay.amount).toBeNull();
    },
  );
});
