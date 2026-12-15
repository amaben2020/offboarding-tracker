import {
  cleanDetails,
  type ClearanceKey,
  type Employee,
  type EmployeeDetails,
  type FinalPay,
} from "../domain/employees";

// The new employee is created outside the reducer (it needs a random id and a
// timestamp) so the reducer itself stays pure and easy to test.
export type EmployeesAction =
  | { type: "added"; employee: Employee }
  | { type: "detailsUpdated"; id: string; details: EmployeeDetails }
  | { type: "clearanceSet"; id: string; key: ClearanceKey; done: boolean }
  | { type: "finalPaySaved"; id: string; finalPay: FinalPay };

function updateOne(
  employees: Employee[],
  id: string,
  update: (employee: Employee) => Employee,
): Employee[] {
  return employees.map((employee) =>
    employee.id === id ? update(employee) : employee,
  );
}

export function employeesReducer(
  employees: Employee[],
  action: EmployeesAction,
): Employee[] {
  switch (action.type) {
    case "added":
      return [...employees, action.employee];
    case "detailsUpdated":
      return updateOne(employees, action.id, (e) => ({
        ...e,
        ...cleanDetails(action.details),
      }));
    case "clearanceSet":
      return updateOne(employees, action.id, (e) => ({
        ...e,
        clearances: { ...e.clearances, [action.key]: action.done },
      }));
    case "finalPaySaved":
      return updateOne(employees, action.id, (e) => ({
        ...e,
        finalPay: action.finalPay,
      }));
  }
}
