interface PillProps {
  done: boolean;
}

export function Pill({ done }: PillProps) {
  return (
    <span className={`pill ${done ? "pill-done" : "pill-pending"}`}>
      {done ? "Done" : "Pending"}
    </span>
  );
}
