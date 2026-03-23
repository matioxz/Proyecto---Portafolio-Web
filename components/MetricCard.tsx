interface MetricCardProps {
  label: string;
  value: string;
}

export function MetricCard({ label, value }: MetricCardProps) {
  return (
    <article className="rounded-2xl border border-line bg-panel/65 p-4 shadow-soft backdrop-blur-sm">
      <p className="text-[11px] uppercase tracking-[0.18em] text-mute">{label}</p>
      <p className="mt-2 font-[var(--font-sora)] text-3xl font-semibold text-text">{value}</p>
    </article>
  );
}
