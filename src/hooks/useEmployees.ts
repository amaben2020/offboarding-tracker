import { useEffect, useReducer, useState } from "react";
import { loadEmployees, saveEmployees } from "../domain/storage";
import { employeesReducer } from "../state/employeesReducer";

export function useEmployees() {
  const [employees, dispatch] = useReducer(
    employeesReducer,
    undefined,
    loadEmployees,
  );
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    setSaveFailed(!saveEmployees(employees));
  }, [employees]);

  return { employees, dispatch, saveFailed };
}
