import type { Filters, Status } from "../../domain/employees";
import { Select } from "../atoms/Select";
import { TextInput } from "../atoms/TextInput";
import { FormField } from "../molecules/FormField";
import { StatusChips } from "../molecules/StatusChips";

interface FilterBarProps {
  filters: Filters;
  byStatus: Record<Status, number>;
  total: number;
  departments: string[];
  onChange: (patch: Partial<Filters>) => void;
}

export function FilterBar({
  filters,
  byStatus,
  total,
  departments,
  onChange,
}: FilterBarProps) {
  return (
    <>
      <StatusChips
        selected={filters.status}
        byStatus={byStatus}
        total={total}
        onSelect={(status) => onChange({ status })}
      />
      <div className="filters">
        <FormField label="Search">
          <TextInput
            type="search"
            placeholder="Name or department"
            value={filters.search}
            onChange={(event) => onChange({ search: event.target.value })}
          />
        </FormField>
        <FormField label="Department">
          <Select
            options={departments}
            placeholderOption="All departments"
            value={filters.department}
            onChange={(event) => onChange({ department: event.target.value })}
          />
        </FormField>
      </div>
    </>
  );
}
