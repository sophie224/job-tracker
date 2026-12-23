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
import { usePageTitle } from '../hooks/usePageTitle'
import { useApplications } from '../hooks/useApplications'
import { useUpcomingInterviews } from '../hooks/useInterviews'
import { STATUSES, statusLabel } from '../utils/statuses'
import BoardStages from '../components/BoardStages'
import KanbanColumn from '../components/KanbanColumn'
import KanbanCard from '../components/KanbanCard'
import PageHeader from '../components/PageHeader'
import PageLoading from '../components/PageLoading'
import PageMessage from '../components/PageMessage'
import { t } from '../i18n'

function firstByApplication(interviews) {
  const first = new Map()
  for (const interview of interviews) {
    if (!first.has(interview.application.id)) first.set(interview.application.id, interview)
  }
  return first
}

export default function Board() {
  usePageTitle(t('board.title'))
  const { applications, loading, error, updateApplicationOptimistic, refetch } =
    useApplications()
  const { interviews, error: interviewsError } = useUpcomingInterviews(100)
  const [activeId, setActiveId] = useState(null)
  const [saveError, setSaveError] = useState(null)

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
    useSensor(KeyboardSensor),
  )

  if (loading) return <PageLoading>{t('board.loading')}</PageLoading>

  if (error) {
    return (
      <PageMessage tone="error">
        <p>{t('applications.loadError', { message: error })}</p>
        <button className="btn-secondary" onClick={refetch}>{t('common.retry')}</button>
      </PageMessage>
    )
  }

  if (applications.length === 0) {
    return (
      <PageMessage title={t('board.emptyTitle')}>
        <p>{t('board.emptyText')}</p>
        <Link to="/applications" state={{ add: true }} className="btn-primary btn-lg">{t('applications.addFirst')}</Link>
      </PageMessage>
    )
  }

  const interviewsByApplication = firstByApplication(interviews)
  const activeApplication = applications.find((app) => app.id === activeId)

  function handleDragStart(event) {
    setActiveId(event.active.id)
    setSaveError(null)
  }

  async function moveApplication(application, status) {
    setSaveError(null)
    const result = await updateApplicationOptimistic(application.id, { status })
    if (result.error) {
      setSaveError(t('board.moveError', { name: application.position, message: result.error.message }))
    }
    return result
  }

  function handleDragEnd({ active, over }) {
    setActiveId(null)
    if (!over) return

    const application = applications.find((app) => app.id === active.id)
    if (application.status !== over.id) moveApplication(application, over.id)
  }

  const hint = (
    <>
      <span className="md:hidden">{t('board.hintPhone')}</span>
      <span className="max-md:hidden">{t('board.hint')}</span>
    </>
  )

  return (
    <section className="flex-1 bg-band text-band-ink">
      <div className="shell py-9 lg:py-12">
        <PageHeader title={t('board.title')} description={hint}>
          <Link to="/applications" state={{ add: true }} className="btn-primary btn-lg">{t('applications.add')}</Link>
        </PageHeader>

        {saveError && (
          <p className="notice-error mt-5" role="alert">{saveError}</p>
        )}
        {interviewsError && (
          <p className="notice-error mt-5">{t('board.datesError', { message: interviewsError })}</p>
        )}

        <div className="mt-7 md:hidden">
          <BoardStages
            applications={applications}
            interviewsByApplication={interviewsByApplication}
            onMove={moveApplication}
          />
        </div>

        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setActiveId(null)}
        >
          <div className="-mx-5 mt-8 overflow-x-auto px-5 pb-4 max-md:hidden [scrollbar-color:var(--color-band-line-strong)_transparent] sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
            <div className="grid min-w-[70rem] grid-cols-5 gap-x-5">
              {STATUSES.map((status, index) => (
                <KanbanColumn
                  key={status}
                  status={status}
                  label={statusLabel(status)}
                  delay={100 + index * 80}
                  applications={applications.filter((app) => app.status === status)}
                  interviewsByApplication={interviewsByApplication}
                />
              ))}
            </div>
          </div>

          <DragOverlay>
            {activeApplication && (
              <KanbanCard
                application={activeApplication}
                nextInterview={interviewsByApplication.get(activeApplication.id)}
                isOverlay
              />
            )}
          </DragOverlay>
        </DndContext>
      </div>
    </section>
  )
}
