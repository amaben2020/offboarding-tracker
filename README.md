# Employee Offboarding Tracker

A single-page tool for HR to track employee exits, clearances and final pay.

- **Stack:** React 18, TypeScript and Vite, organised with atomic design.
- **Storage:** data is saved in the browser with `localStorage`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # 19 Vitest tests: domain rules and reducer
npm run build      # type-check, then production build in dist/
```

## Features

- **Add employee:** name, department, exit type (Resignation / Termination / End of Contract / Other) and last working day.
- **Clearance checklist:** Handover plus Manager, IT, Admin, Finance and HR, each Done or Pending, with a progress bar.
- **Automatic status:**
  - _Not Started_: no clearances done.
  - _In Progress_: some done.
  - _Ready for Final Pay_: all 6 done.
  - _Closed_: all 6 done, and a final pay amount and pay date are saved.
- **Final pay:** amount in NGN and pay date, with the management note about when final pay is paid.
- **Dashboard:** total exits, fully cleared, overdue and total final pay.
- **Filters:** status chips with counts, a department filter, and search by name or department.
- **Persistence:** data survives a refresh. Corrupt or partial saved data loads safely instead of crashing.
- **Bonus features:**
  - search
  - editing an employee's details
  - an **Overdue** flag
  - a short "Saved" confirmation after each change

## Structure (atomic design)

```
src/
  domain/        pure rules: status, overdue, totals, filters, storage, formatting (no React)
  state/         employeesReducer: pure state transitions (unit tested)
  hooks/         useEmployees (reducer + localStorage), useToast
  components/
    atoms/       Button, TextInput, Select, Badge, Pill, Avatar, ProgressBar, Chip, StatusDot
    molecules/   FormField, StatCard, ClearanceToggle, StatusChips, EmployeeIdentity, StatusBadges
    organisms/   DashboardStats, EmployeeForm, FilterBar, ClearanceChecklist, FinalPayForm,
                 EmployeeCard, EmployeeList, StatusLegend, Toast
    templates/   TrackerTemplate: page layout only
  pages/         OffboardingTrackerPage: wires state, handlers and memoised derived data
```

## Performance

- **Fewer re-renders:** `EmployeeCard` and `DashboardStats` are wrapped in `React.memo`.
- **Stable handlers:** handlers use `useCallback`, so their identity doesn't change between renders.
- **Derived data:** the totals, department list and filtered list use `useMemo`.
- **One card per change:** the reducer replaces only the employee that changed, so ticking a clearance re-renders one card instead of the whole list.

## UI conventions

- **Yellow fields:** values HR enters by hand.
- **Status colours:**
  - grey: Not Started
  - amber: In Progress
  - teal: Ready for Final Pay
  - green: Closed
  - red: Overdue
