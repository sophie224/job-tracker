import { statusStyle } from '../utils/statusStyles'

export default function StatusPipeline({ data }) {
  const total = data.reduce((sum, row) => sum + row.count, 0)

  return (
    <figure className="panel p-5 sm:p-6">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">Where everything stands</h2>
        <span className="text-sm text-muted tabular-nums">{total} applications</span>
      </figcaption>

      <div
        className="mt-4 flex h-4 gap-1 overflow-hidden rounded-full bg-sunken"
        role="img"
        aria-label={data.map((row) => `${row.label}: ${row.count}`).join(', ')}
      >
        {data
          .filter((row) => row.count > 0)
          .map((row) => (
            <span
              key={row.status}
              className={`h-full origin-left animate-[grow_700ms_ease-out_both] ${statusStyle(row.status).dot}`}
              style={{ flexGrow: row.count }}
              title={`${row.label}: ${row.count}`}
            />
          ))}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-5">
        {data.map((row) => {
          const share = total === 0 ? 0 : Math.round((row.count / total) * 100)
          return (
            <div key={row.status} className="flex flex-col">
              <dt className="flex items-center gap-1.5 text-sm font-medium text-ink-soft">
                <span className={`size-2 rounded-full ${statusStyle(row.status).dot}`} aria-hidden="true" />
                {row.label}
              </dt>
              <dd className="font-display text-3xl font-bold tabular-nums">{row.count}</dd>
              <dd className="text-xs text-muted tabular-nums">{share}%</dd>
            </div>
          )
        })}
      </dl>
    </figure>
  )
}
