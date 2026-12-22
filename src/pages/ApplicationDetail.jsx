import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useApplication } from '../hooks/useApplication'
import { useAuth } from '../hooks/useAuth'
import ApplicationInfo from '../components/ApplicationInfo'
import ApplicationForm from '../components/ApplicationForm'
import ConfirmDeleteButton from '../components/ConfirmDeleteButton'
import CvSection from '../components/CvSection'
import Icon from '../components/Icon'
import InterviewList from '../components/InterviewList'
import Modal from '../components/Modal'
import StatusSelect from '../components/StatusSelect'
import PageMessage from '../components/PageMessage'
import { isDemoUser } from '../utils/demo'
import { statusStyle } from '../utils/statusStyles'

export default function ApplicationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()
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
    <Link
      to="/applications"
      className="inline-flex items-center gap-1 self-start rounded-lg py-1 pr-2 text-sm font-medium text-muted hover:text-ink"
    >
      <Icon name="back" />
      All applications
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
      <PageMessage title="Application not found" icon="briefcase">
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

  const interviewCount = application.interviews.length

  return (
    <section className="flex flex-col gap-6">
      {backLink}

      <header className="panel relative overflow-hidden p-6 sm:p-8">
        <span className={`absolute inset-x-0 top-0 h-1.5 ${statusStyle(application.status).dot}`} aria-hidden="true" />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-base font-medium text-ink-soft">{application.company}</p>
            <h1 className="mt-1 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
              {application.position}
            </h1>
          </div>
          <StatusSelect value={application.status} onChange={(status) => updateApplication({ status })} />
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
          <button className="btn-secondary" onClick={() => setEditing(true)}>
            <Icon name="pencil" />
            Edit details
          </button>
          <ConfirmDeleteButton
            onConfirm={handleDelete}
            title="Delete this application?"
            description={`${application.position} at ${application.company}${
              interviewCount > 0
                ? ` and its ${interviewCount} ${interviewCount === 1 ? 'interview' : 'interviews'}`
                : ''
            } will be deleted for good. You can't undo this.`}
            confirmLabel="Delete application"
          />
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
        <div className="flex flex-col gap-6">
          <ApplicationInfo application={application} />
          {!isDemoUser(user) && (
            <CvSection application={application} updateApplication={updateApplication} />
          )}
        </div>
        <InterviewList
          interviews={application.interviews}
          onAdd={addInterview}
          onUpdate={updateInterview}
          onDelete={deleteInterview}
          startAdding={location.state?.addInterview === true}
        />
      </div>

      <Modal open={editing} onClose={() => setEditing(false)} title="Edit application">
        <ApplicationForm
          initialValues={application}
          onSubmit={handleSave}
          onCancel={() => setEditing(false)}
          submitLabel="Save changes"
        />
      </Modal>
    </section>
  )
}
