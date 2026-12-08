import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useApplication } from '../hooks/useApplication'
import ApplicationInfo from '../components/ApplicationInfo'
import ApplicationForm from '../components/ApplicationForm'
import ConfirmDeleteButton from '../components/ConfirmDeleteButton'
import CvSection from '../components/CvSection'
import InterviewList from '../components/InterviewList'
import StatusBadge from '../components/StatusBadge'
import StatusSelect from '../components/StatusSelect'
import PageMessage from '../components/PageMessage'
import { statusStyle } from '../utils/statusStyles'

export default function ApplicationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const {
    application,
    loading,
    error,
    updateApplication,
    deleteApplication,
    refetch,
    addInterview,
    updateInterview,
    deleteInterview,
  } = useApplication(id)
  const [editing, setEditing] = useState(false)

  const backLink = (
    <Link to="/applications" className="text-sm font-medium text-muted hover:text-ink">
      ← All applications
    </Link>
  )

  if (loading) {
    return <PageMessage>Loading application...</PageMessage>
  }

  if (error) {
    return (
      <PageMessage tone="error">
        <p>Couldn't load this application: {error}</p>
        <button className="btn-secondary" onClick={refetch}>Retry</button>
        {backLink}
      </PageMessage>
    )
  }

  if (!application) {
    return (
      <PageMessage title="Application not found">
        <p>It may have been deleted, or the link is wrong.</p>
        {backLink}
      </PageMessage>
    )
  }

  async function handleSave(values) {
    const result = await updateApplication(values)
    if (!result.error) setEditing(false)
    return result
  }

  async function handleDelete() {
    const result = await deleteApplication()
    if (!result.error) navigate('/applications', { replace: true })
    return result
  }

  return (
    <section className="flex flex-col gap-5">
      {backLink}

      <header
        className={`panel relative flex flex-wrap items-start justify-between gap-4 overflow-hidden border-t-4 p-5 sm:p-6 ${statusStyle(application.status).border}`}
      >
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{application.position}</h1>
          <p className="mt-1 text-lg font-medium text-ink-soft">{application.company}</p>
        </div>
        {editing ? (
          <StatusBadge status={application.status} />
        ) : (
          <StatusSelect
            value={application.status}
            onChange={(status) => updateApplication({ status })}
          />
        )}
      </header>

      {editing ? (
        <div className="panel p-5 sm:p-6">
          <ApplicationForm
            initialValues={application}
            onSubmit={handleSave}
            onCancel={() => setEditing(false)}
            submitLabel="Save changes"
          />
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            <button className="btn-primary" onClick={() => setEditing(true)}>
              Edit
            </button>
            <ConfirmDeleteButton onConfirm={handleDelete} />
          </div>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
            <div className="flex flex-col gap-5">
              <ApplicationInfo application={application} />
              <CvSection application={application} updateApplication={updateApplication} />
            </div>
            <InterviewList
              interviews={application.interviews}
              onAdd={addInterview}
              onUpdate={updateInterview}
              onDelete={deleteInterview}
              startAdding={location.state?.addInterview === true}
            />
          </div>
        </>
      )}
    </section>
  )
}
