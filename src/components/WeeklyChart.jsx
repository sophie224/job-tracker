import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { useInView } from '../hooks/useInView'
import { t } from '../i18n'

const AXIS_TICK = { fill: 'var(--c-muted)', fontSize: 15 }
const COUNT_LABEL = { fill: 'var(--c-ink)', fontSize: 20, fontWeight: 700 }

function renderTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const count = payload[0].value
  return (
    <div className="flex flex-col rounded-lg border border-line bg-surface px-3 py-2 text-sm">
      <strong className="text-ink">{t('applications.count', { count })}</strong>
      <span className="text-muted">{t('chart.weekOf', { date: label })}</span>
    </div>
  )
}

export default function WeeklyChart({ data }) {
  const { ref, inView } = useInView()
  const total = data.reduce((sum, week) => sum + week.count, 0)
  const summary = t('chart.summary', { weeks: data.length, total })

  return (
    <figure className="min-w-0">
      <figcaption>
        <h2 className="section-title">{t('chart.title')}</h2>
        <p className="mt-1.5 text-muted">{summary}</p>
      </figcaption>

      <div ref={ref} className="mt-4 h-62.5" role="img" aria-label={`${t('chart.title')}. ${summary}`}>
        {inView && (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data} margin={{ top: 28, right: 0, bottom: 0, left: 0 }}>
              <XAxis dataKey="label" tickLine={false} axisLine={{ stroke: 'var(--c-ink)', strokeWidth: 2 }} tick={AXIS_TICK} />
              <Tooltip content={renderTooltip} cursor={{ fill: 'var(--c-sunken)' }} />
              <Bar
                dataKey="count"
                fill="var(--c-chart)"
                maxBarSize={44}
                radius={[4, 4, 0, 0]}
              >
                <LabelList dataKey="count" position="top" formatter={(count) => count || ''} style={COUNT_LABEL} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted hover:text-ink">{t('chart.showTable')}</summary>
        <table className="mt-2 w-full text-left tabular-nums">
          <thead>
            <tr className="border-b border-line text-muted">
              <th className="py-1.5 font-medium">{t('chart.week')}</th>
              <th className="py-1.5 text-right font-medium">{t('applications.title')}</th>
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
