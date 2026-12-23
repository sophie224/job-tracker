import { useDroppable } from '@dnd-kit/core'
import DraggableCard from './DraggableCard'
import StageHeading from './StageHeading'
import { t } from '../i18n'

export default function KanbanColumn({ status, label, applications, interviewsByApplication, delay }) {
  const { setNodeRef, isOver } = useDroppable({ id: status })

  return (
    <section className="flex animate-rise flex-col" style={{ animationDelay: `${delay}ms` }} aria-label={label}>
      <StageHeading status={status} label={label} count={applications.length} />

      <div
        ref={setNodeRef}
        className={`-mx-1.5 mt-1.5 flex min-h-60 flex-1 flex-col gap-2.5 rounded-xl p-1.5 transition-colors ${
          isOver ? 'bg-band-line/60' : ''
        }`}
      >
        {applications.length === 0 ? (
          <p className="flex h-25 items-center justify-center rounded-lg border-2 border-dashed border-band-line-strong text-sm text-band-muted">
            {t('board.dropHere')}
          </p>
        ) : (
          applications.map((application) => (
            <DraggableCard
              key={application.id}
              application={application}
              nextInterview={interviewsByApplication.get(application.id)}
            />
          ))
        )}
      </div>
    </section>
  )
}
