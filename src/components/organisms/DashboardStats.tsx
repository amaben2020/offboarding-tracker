import { memo } from "react";
import type { Summary } from "../../domain/employees";
import { formatNaira } from "../../domain/format";
import { StatCard } from "../molecules/StatCard";

export const DashboardStats = memo(function DashboardStats({
  summary,
}: {
  summary: Summary;
}) {
  return (
    <section aria-label="Summary" className="dashboard">
      <StatCard label="Total exits" value={summary.totalExits} />
      <StatCard
        label="Fully cleared"
        value={summary.fullyCleared}
        tone="good"
      />
      <StatCard
        label="Overdue"
        value={summary.overdue}
        tone={summary.overdue > 0 ? "alert" : "default"}
      />
      <StatCard
        label="Total final pay"
        value={formatNaira(summary.totalFinalPay)}
        tone="wide"
      />
    </section>
  );
});
