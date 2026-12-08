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
import PageHeader from '../components/PageHeader'
import PageMessage from '../components/PageMessage'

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

  if (loading) return <PageMessage>Loading board...</PageMessage>

  if (error) {
    return (
      <PageMessage tone="error">
        <p>Couldn't load applications: {error}</p>
        <button className="btn-secondary" onClick={refetch}>Retry</button>
      </PageMessage>
    )
  }

  if (applications.length === 0) {
    return (
      <PageMessage title="Your board is empty" icon="board">
        <p>Add an application and it shows up here in its status column.</p>
        <Link to="/applications" className="btn-primary">Add your first application</Link>
      </PageMessage>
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
      <PageHeader title="Board" description="Drag a card to another column to change its status." />

      {saveError && (
        <p className="mb-4 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">{saveError}</p>
      )}

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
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
