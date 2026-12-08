import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { useApplications } from '../hooks/useApplications'
import { STATUS_OPTIONS } from '../utils/statuses'
import KanbanColumn from '../components/KanbanColumn'
import KanbanCard from '../components/KanbanCard'
import './Board.css'

export default function Board() {
  const { applications, loading, error, updateApplicationOptimistic, refetch } =
    useApplications()
  const [activeId, setActiveId] = useState(null)
  const [saveError, setSaveError] = useState(null)

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
    useSensor(KeyboardSensor),
  )

  if (loading) return <p className="board-message">Loading board...</p>

  if (error) {
    return (
      <div className="board-message board-error">
        <p>Couldn't load applications: {error}</p>
        <button className="button-secondary" onClick={refetch}>Retry</button>
      </div>
    )
  }

  if (applications.length === 0) {
    return (
      <div className="board-message">
        <p>No applications yet.</p>
        <Link to="/applications" className="button-primary">Add your first application</Link>
      </div>
    )
  }

  const activeApplication = applications.find((app) => app.id === activeId)

  function handleDragStart(event) {
    setActiveId(event.active.id)
    setSaveError(null)
  }

  async function handleDragEnd(event) {
    setActiveId(null)
    const { active, over } = event

    if (!over) return

    const application = applications.find((app) => app.id === active.id)
    const newStatus = over.id

    if (application.status === newStatus) return

    const { error } = await updateApplicationOptimistic(application.id, { status: newStatus })
    if (error) {
      setSaveError(`Couldn't move "${application.position}": ${error.message}`)
    }
  }

  return (
    <section>
      <h1 className="board-title">Board</h1>
      <p className="board-hint">Drag a card to another column to change its status.</p>

      {saveError && <p className="board-save-error">{saveError}</p>}

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <div className="board">
          {STATUS_OPTIONS.map(({ value, label }) => (
            <KanbanColumn
              key={value}
              status={value}
              label={label}
              applications={applications.filter((app) => app.status === value)}
            />
          ))}
        </div>

        <DragOverlay>
          {activeApplication && <KanbanCard application={activeApplication} isOverlay />}
        </DragOverlay>
      </DndContext>
    </section>
  )
}
