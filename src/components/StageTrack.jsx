import { STAGES, statusLabel } from '../utils/statuses'
import { statusStyle } from '../utils/statusStyles'
import { t } from '../i18n'

const POINTS = [10, 50, 90, 130]

export default function StageTrack({ status }) {
  const rejected = status === 'rejected'
  const current = rejected ? 1 : STAGES.indexOf(status)
  const style = (index) => statusStyle(rejected ? 'rejected' : STAGES[index])

  return (
    <svg viewBox="0 0 140 22" className="hidden h-5.5 w-35 shrink-0 md:block" role="img" aria-label={t('status.current', { status: statusLabel(status) })}>
      <path d="M10 11H130" className="stroke-line" strokeWidth="4" />
      {POINTS.slice(0, current).map((x, index) => (
        <path key={x} d={`M${x} 11h40`} className={style(index).stageStroke} strokeWidth="4" />
      ))}
      {POINTS.map((x, index) => (
        <circle
          key={x}
          cx={x}
          cy="11"
          r={index === current ? 8 : 6}
          strokeWidth="2"
          className={
            index <= current ? `${style(index).stageFill} ${style(index).stageStroke}` : 'fill-canvas stroke-line-strong'
          }
        />
      ))}
    </svg>
  )
}
