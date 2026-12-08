import { useDroppable } from '@dnd-kit/core'
import DraggableCard from './DraggableCard'
import './StatusBadge.css'
import './KanbanColumn.css'

export default function KanbanColumn({ status, label, applications }) {
  const { setNodeRef, isOver } = useDroppable({ id: status })

  return (
    <section className={`kanban-column${isOver ? ' kanban-column-over' : ''}`}>
      <header className={`kanban-column-header status-${status}`}>
        <span>{label}</span>
        <span className="kanban-column-count">{applications.length}</span>
      </header>

      <div ref={setNodeRef} className="kanban-column-body">
        {applications.length === 0 ? (
          <p className="kanban-column-empty">Drop here</p>
        ) : (
          applications.map((application) => (
            <DraggableCard key={application.id} application={application} />
          ))
        )}
      </div>
    </section>
  )
}
