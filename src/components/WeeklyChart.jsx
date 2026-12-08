import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const AXIS_TICK = { fill: 'var(--c-muted)', fontSize: 12 }

function renderTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const count = payload[0].value
  return (
    <div className="flex flex-col rounded-lg border border-line bg-surface px-3 py-2 text-sm shadow-lg">
      <strong className="text-ink">{count} {count === 1 ? 'application' : 'applications'}</strong>
      <span className="text-muted">Week of {label}</span>
    </div>
  )
}

export default function WeeklyChart({ data }) {
  const total = data.reduce((sum, week) => sum + week.count, 0)

  return (
    <figure className="panel p-5 sm:p-6">
      <figcaption>
        <h2 className="text-lg font-semibold">Applications per week</h2>
        <p className="mt-0.5 text-sm text-muted">Last {data.length} weeks, by applied date. {total} in total.</p>
      </figcaption>

      <div className="mt-4" role="img" aria-label={`Applications per week. ${total} in the last ${data.length} weeks.`}>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
            <CartesianGrid vertical={false} stroke="var(--c-line)" />
            <XAxis dataKey="label" tickLine={false} axisLine={{ stroke: 'var(--c-line-strong)' }} tick={AXIS_TICK} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={AXIS_TICK} />
            <Tooltip content={renderTooltip} cursor={{ fill: 'var(--c-sunken)' }} />
            <Bar
              dataKey="count"
              fill="var(--c-applied)"
              maxBarSize={28}
              radius={[6, 6, 0, 0]}
              activeBar={{ fill: 'var(--c-accent)' }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted hover:text-ink">Show as table</summary>
        <table className="mt-2 w-full text-left tabular-nums">
          <thead>
            <tr className="border-b border-line text-muted">
              <th className="py-1.5 font-medium">Week of</th>
              <th className="py-1.5 text-right font-medium">Applications</th>
            </tr>
          </thead>
          <tbody>
            {data.map((week) => (
              <tr key={week.key} className="border-b border-line last:border-0">
                <td className="py-1.5">{week.label}</td>
                <td className="py-1.5 text-right">{week.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
