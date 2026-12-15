import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  EXIT_TYPES,
  cleanDetails,
  isExitType,
  type Employee,
  type EmployeeDetails,
} from "../../domain/employees";
import { Button } from "../atoms/Button";
import { Select } from "../atoms/Select";
import { TextInput } from "../atoms/TextInput";
import { FormField } from "../molecules/FormField";

interface EmployeeFormProps {
  /** The employee being edited, or null when adding. Remount (via key) to switch. */
  editing: Employee | null;
  departments: string[];
  onSubmit: (details: EmployeeDetails) => void;
  onCancel: () => void;
}

const EMPTY: EmployeeDetails = {
  name: "",
  department: "",
  exitType: "Resignation",
  lastWorkingDay: "",
};

export function EmployeeForm({
  editing,
  departments,
  onSubmit,
  onCancel,
}: EmployeeFormProps) {
  const [details, setDetails] = useState<EmployeeDetails>(() =>
    editing ? cleanDetails(editing) : EMPTY,
  );
  const nameRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const editingId = editing?.id;

  // Keyed on the id, not the object: the object changes on every clearance tick.
  useEffect(() => {
    if (!editingId) return;
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    nameRef.current?.focus({ preventScroll: true });
  }, [editingId]);

  const update = <K extends keyof EmployeeDetails>(
    field: K,
    value: EmployeeDetails[K],
  ) => setDetails((current) => ({ ...current, [field]: value }));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!details.name.trim() || !details.department.trim()) {
      // "required" accepts whitespace, so blank-looking names get an explicit message.
      nameRef.current?.setCustomValidity(
        details.name.trim() ? "" : "Enter the employee's name",
      );
      formRef.current?.reportValidity();
      return;
    }
    onSubmit(details);
    setDetails(EMPTY);
  }

  return (
    <form ref={formRef} className="employee-form" onSubmit={handleSubmit}>
      <FormField label="Full name">
        <TextInput
          ref={nameRef}
          entry
          name="name"
          autoComplete="off"
          required
          value={details.name}
          onChange={(event) => {
            event.target.setCustomValidity("");
            update("name", event.target.value);
          }}
        />
      </FormField>
      <FormField label="Department">
        <TextInput
          entry
          name="department"
          list="department-suggestions"
          autoComplete="off"
          placeholder="e.g. Finance"
          required
          value={details.department}
          onChange={(event) => update("department", event.target.value)}
        />
        <datalist id="department-suggestions">
          {departments.map((department) => (
            <option key={department} value={department} />
          ))}
        </datalist>
      </FormField>
      <FormField label="Exit type">
        <Select
          entry
          name="exitType"
          options={EXIT_TYPES}
          value={details.exitType}
          onChange={(event) =>
            isExitType(event.target.value) &&
            update("exitType", event.target.value)
          }
        />
      </FormField>
      <FormField label="Last working day">
        <TextInput
          entry
          type="date"
          name="lastWorkingDay"
          required
          value={details.lastWorkingDay}
          onChange={(event) => update("lastWorkingDay", event.target.value)}
        />
      </FormField>
      <div className="form-actions">
        <Button type="submit">
          {editing ? "Save changes" : "Add employee"}
        </Button>
        {editing && (
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
