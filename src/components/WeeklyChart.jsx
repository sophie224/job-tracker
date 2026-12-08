import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

function renderTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const count = payload[0].value
  return (
    <div className="chart-tooltip">
      <strong>{count} {count === 1 ? 'application' : 'applications'}</strong>
      <span>Week of {label}</span>
    </div>
  )
}

export default function WeeklyChart({ data }) {
  const total = data.reduce((sum, week) => sum + week.count, 0)

  return (
    <figure className="chart-card">
      <figcaption>
        <h2>Applications per week</h2>
        <p>Last {data.length} weeks, by applied date · {total} total</p>
      </figcaption>

      <div className="chart-area" role="img" aria-label={`Applications per week. ${total} in the last ${data.length} weeks.`}>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
            <CartesianGrid vertical={false} className="chart-grid" />
            <XAxis dataKey="label" tickLine={false} className="chart-axis" />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} className="chart-axis" />
            <Tooltip content={renderTooltip} cursor={{ className: 'chart-cursor' }} />
            <Bar
              dataKey="count"
              className="chart-bar"
              maxBarSize={24}
              radius={[4, 4, 0, 0]}
              activeBar={{ className: 'chart-bar-active' }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <details className="chart-table">
        <summary>Show as table</summary>
        <table>
          <thead>
            <tr><th>Week of</th><th>Applications</th></tr>
          </thead>
          <tbody>
            {data.map((week) => (
              <tr key={week.key}><td>{week.label}</td><td>{week.count}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
