import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { t } from '../i18n'
import { STATUSES, statusLabel } from '../utils/statuses'
import KanbanCard from './KanbanCard'
import StageTabs from './StageTabs'
import StatusSelect from './StatusSelect'

export default function BoardStages({ applications, interviewsByApplication, onMove }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [firstStage] = useState(() =>
    STATUSES.find((status) => applications.some((app) => app.status === status)),
  )
  const [moved, setMoved] = useState(null)

  const requested = searchParams.get('stage')
  const active = STATUSES.includes(requested) ? requested : firstStage
  const visible = applications.filter((app) => app.status === active)
  const counts = Object.fromEntries(
    STATUSES.map((status) => [status, applications.filter((app) => app.status === status).length]),
  )

  function selectStage(status) {
    setMoved(null)
    setSearchParams({ stage: status }, { replace: true })
  }

  async function move(application, status) {
    setMoved(null)
    const result = await onMove(application, status)
    if (!result.error) {
      setMoved(t('board.moved', { name: application.position, status: statusLabel(status) }))
    }
    return result
  }

  return (
    <div>
      <StageTabs active={active} counts={counts} onSelect={selectStage} />

      <p className="text-sm text-band-muted not-empty:mt-4" role="status">{moved}</p>

      {visible.length === 0 ? (
        <p className="mt-4 rounded-lg border-2 border-dashed border-band-line-strong px-4 py-8 text-center text-band-muted">
          {t('board.emptyStage')}
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-2.5">
          {visible.map((application) => (
            <li key={application.id}>
              <KanbanCard application={application} nextInterview={interviewsByApplication.get(application.id)}>
                <StatusSelect value={application.status} onChange={(status) => move(application, status)} />
              </KanbanCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
