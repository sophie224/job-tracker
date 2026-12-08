export default function StatCard({ label, value, hint }) {
  return (
    <div className="flex flex-col gap-0.5 px-5 py-4">
      <span className="text-sm font-medium text-muted">{label}</span>
      <span className="font-display text-2xl font-bold text-ink tabular-nums">{value}</span>
      {hint && <span className="text-xs text-faint">{hint}</span>}
    </div>
  )
}
