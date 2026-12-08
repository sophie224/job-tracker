import { useDraggable } from '@dnd-kit/core'
import KanbanCard from './KanbanCard'

export default function DraggableCard({ application }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: application.id,
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="draggable-card"
      style={{ opacity: isDragging ? 0.4 : 1 }}
    >
      <KanbanCard application={application} />
    </div>
  )
}
