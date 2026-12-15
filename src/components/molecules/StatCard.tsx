import type { ReactNode } from "react";

type Tone = "default" | "good" | "alert" | "wide";

interface StatCardProps {
  label: string;
  value: ReactNode;
  tone?: Tone;
}

export function StatCard({ label, value, tone = "default" }: StatCardProps) {
  return (
    <div className={`stat stat-${tone}`}>
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
    </div>
  );
}
