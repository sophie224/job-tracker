export default function StatusBreakdown({ data }) {
  const max = Math.max(...data.map((row) => row.count), 1)
  const total = data.reduce((sum, row) => sum + row.count, 0)

  return (
    <figure className="chart-card">
      <figcaption>
        <h2>Applications by status</h2>
        <p>{total} applications</p>
      </figcaption>

      <ul className="status-bars">
        {data.map((row) => {
          const share = total === 0 ? 0 : Math.round((row.count / total) * 100)
          return (
            <li key={row.status} title={`${row.label}: ${row.count} (${share}%)`}>
              <span className="status-bars-label">{row.label}</span>
              <span className="status-bars-track">
                {row.count > 0 && (
                  <span className="status-bars-fill" style={{ width: `${(row.count / max) * 100}%` }} />
                )}
              </span>
              <span className="status-bars-value">{row.count}</span>
            </li>
          )
        })}
      </ul>
    </figure>
  )
}
