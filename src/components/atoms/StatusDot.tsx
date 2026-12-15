export function StatusDot({ tone }: { tone: string }) {
  return <span className={`dot ${tone}`} aria-hidden="true" />;
}
