import JourneyNode from './JourneyNode'
import { STAGES, statusLabel } from '../utils/statuses'
import { statusStyle } from '../utils/statusStyles'
import { t } from '../i18n'

const GLYPHS = { wishlist: 'save', applied: 'apply', interview: 'talk', offer: 'done', rejected: 'stop' }
const START = 45
const END = 1195

function stagesFor(status, interviewed) {
  if (status !== 'rejected') return STAGES
  return interviewed
    ? ['wishlist', 'applied', 'interview', 'rejected']
    : ['wishlist', 'applied', 'rejected']
}

export default function StageProgress({ status, interviewed }) {
  const stages = stagesFor(status, interviewed)
  const current = stages.indexOf(status)
  const step = (END - START) / (stages.length - 1)
  const x = (index) => START + index * step

  function anchor(index) {
    if (index === 0) return 'start'
    return index === stages.length - 1 ? 'end' : 'middle'
  }

  function labelX(index) {
    if (index === 0) return 0
    return index === stages.length - 1 ? 1240 : x(index)
  }

  return (
    <svg viewBox="0 0 1240 130" className="mt-9 hidden w-full sm:block" role="img" aria-label={t('status.current', { status: statusLabel(status) })}>
      <path d={`M${START} 48H${END}`} className="stroke-band-line" strokeWidth="40" />
      {stages.slice(0, -1).map((stage, index) => {
        if (index > current) return null
        const length = index === current ? step / 2 : step
        return (
          <path
            key={stage}
            d={`M${x(index)} 48h${length}`}
            pathLength="1"
            strokeDasharray="1"
            strokeWidth="8"
            className={`animate-draw ${statusStyle(stage).stroke}`}
            style={{ animationDelay: `${index * 300 + 200}ms` }}
          />
        )
      })}
      {stages.map((stage, index) => (
        <g key={stage}>
          {index <= current ? (
            <JourneyNode x={x(index)} y={48} radius={index === current ? 36 : 28} status={stage} glyph={GLYPHS[stage]} delay={index * 300} />
          ) : (
            <circle cx={x(index)} cy="48" r="33" className="fill-band stroke-band-line" strokeWidth="9" />
          )}
          <text
            x={labelX(index)}
            y="122"
            textAnchor={anchor(index)}
            fontSize="21"
            fontWeight="700"
            className={index <= current ? 'fill-band-ink' : 'fill-band-muted'}
          >
            {statusLabel(stage)}
          </text>
        </g>
      ))}
    </svg>
  )
}
