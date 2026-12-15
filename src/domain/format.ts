import type { Status } from "./employees";

const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 2,
});

export function formatNaira(amount: number | null): string {
  return nairaFormatter.format(amount ?? 0);
}

// Parse YYYY-MM-DD as a local date; new Date("2026-12-15") would be UTC midnight.
export function formatDate(isoDate: string): string {
  if (!isoDate) return "—";
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function statusClass(status: Status): string {
  return `status-${status.toLowerCase().replaceAll(" ", "-")}`;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}
