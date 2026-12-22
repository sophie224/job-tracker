import { useDraggable } from '@dnd-kit/core'
import KanbanCard from './KanbanCard'

export default function DraggableCard({ application, nextInterview }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: application.id,
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`cursor-grab touch-manipulation rounded-lg active:cursor-grabbing ${
        isDragging ? 'outline-2 -outline-offset-2 outline-band-line-strong outline-dashed *:invisible' : ''
      }`}
    >
      <KanbanCard application={application} nextInterview={nextInterview} />
    </div>
  )
}
