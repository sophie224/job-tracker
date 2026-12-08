import { statusLabel } from '../utils/statuses'
import { statusStyle } from '../utils/statusStyles'

export default function StatusBadge({ status }) {
  const style = statusStyle(status)
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${style.badge}`}>
      <span className={`size-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {statusLabel(status)}
    </span>
  )
}
