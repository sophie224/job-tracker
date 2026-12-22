export default function StatCard({ label, value, hint }) {
  return (
    <div className="flex flex-col lg:px-6 lg:first:pl-0">
      <dt className="font-semibold">{label}</dt>
      <dd className="text-5xl leading-tight font-extrabold tracking-tight">{value}</dd>
      <dd className="text-sm text-band-muted">{hint}</dd>
    </div>
  )
}
