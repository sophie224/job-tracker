import { useDroppable } from '@dnd-kit/core'
import DraggableCard from './DraggableCard'
import { statusStyle } from '../utils/statusStyles'

export default function KanbanColumn({ status, label, applications }) {
  const { setNodeRef, isOver } = useDroppable({ id: status })
  const style = statusStyle(status)

  return (
    <section
      className={`flex w-64 shrink-0 flex-col rounded-xl border-t-4 bg-sunken transition-colors lg:w-auto ${style.border} ${
        isOver ? 'ring-2 ring-accent/40' : ''
      }`}
    >
      <header className="flex items-center justify-between px-3 pt-3 pb-2">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span className={`size-2 rounded-full ${style.dot}`} aria-hidden="true" />
          {label}
        </span>
        <span className="rounded-full bg-surface px-2 text-xs font-semibold text-muted tabular-nums">
          {applications.length}
        </span>
      </header>

      <div ref={setNodeRef} className="flex min-h-40 flex-1 flex-col gap-2 p-2 pt-0">
        {applications.length === 0 ? (
          <p className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-line-strong text-xs text-faint">
            Drop here
          </p>
        ) : (
          applications.map((application) => (
            <DraggableCard key={application.id} application={application} />
          ))
        )}
      </div>
    </section>
  )
}
