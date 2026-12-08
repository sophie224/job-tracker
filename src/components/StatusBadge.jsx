import { statusLabel } from '../utils/statuses'
import './StatusBadge.css'

export default function StatusBadge({ status }) {
  return <span className={`status-badge status-${status}`}>{statusLabel(status)}</span>
}
