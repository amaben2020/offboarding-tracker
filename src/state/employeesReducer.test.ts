import { describe, expect, it } from "vitest";
import { createEmployee } from "../domain/employees";
import { employeesReducer } from "./employeesReducer";

const ada = createEmployee({
  name: "Ada",
  department: "Finance",
  exitType: "Resignation",
  lastWorkingDay: "2026-12-10",
});
const tunde = createEmployee({
  name: "Tunde",
  department: "IT",
  exitType: "Other",
  lastWorkingDay: "2026-12-20",
});

describe("employeesReducer", () => {
  it("adds an employee", () => {
    expect(employeesReducer([], { type: "added", employee: ada })).toEqual([
      ada,
    ]);
  });

  it("replaces only the employee that changed, so memoised cards can skip the rest", () => {
    const next = employeesReducer([ada, tunde], {
      type: "clearanceSet",
      id: ada.id,
      key: "it",
      done: true,
    });
    expect(next[0].clearances.it).toBe(true);
    expect(next[0]).not.toBe(ada);
    expect(next[1]).toBe(tunde);
  });

  it("editing details keeps clearances ticked since the edit form opened", () => {
    const ticked = employeesReducer([ada], {
      type: "clearanceSet",
      id: ada.id,
      key: "hr",
      done: true,
    });
    // The form still holds the employee as it was when Edit was clicked (hr not done).
    const staleFormValues = { ...ada, department: "Treasury" };
    const [edited] = employeesReducer(ticked, {
      type: "detailsUpdated",
      id: ada.id,
      details: staleFormValues,
    });
    expect(edited.department).toBe("Treasury");
    expect(edited.clearances.hr).toBe(true);
  });

  it("saves final pay", () => {
    const [saved] = employeesReducer([ada], {
      type: "finalPaySaved",
      id: ada.id,
      finalPay: { amount: 450000, payDate: "2026-12-28" },
    });
    expect(saved.finalPay).toEqual({ amount: 450000, payDate: "2026-12-28" });
  });
});
