import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApplication } from '../hooks/useApplication'
import ApplicationInfo from '../components/ApplicationInfo'
import ApplicationForm from '../components/ApplicationForm'
import ConfirmDeleteButton from '../components/ConfirmDeleteButton'
import CvSection from '../components/CvSection'
import InterviewList from '../components/InterviewList'
import StatusBadge from '../components/StatusBadge'
import StatusSelect from '../components/StatusSelect'
import './ApplicationDetail.css'

export default function ApplicationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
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
    <Link to="/applications" className="detail-back">← All applications</Link>
  )

  if (loading) {
    return <p className="detail-message">Loading application...</p>
  }

  if (error) {
    return (
      <div className="detail-message detail-error">
        <p>Couldn't load this application: {error}</p>
        <button className="button-secondary" onClick={refetch}>Retry</button>
        {backLink}
      </div>
    )
  }

  if (!application) {
    return (
      <div className="detail-message">
        <h1>Application not found</h1>
        <p>It may have been deleted, or the link is wrong.</p>
        {backLink}
      </div>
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
    <section className="detail">
      {backLink}

      <header className="detail-header">
        <div>
          <h1>{application.position}</h1>
          <p className="detail-company">{application.company}</p>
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
        <ApplicationForm
          initialValues={application}
          onSubmit={handleSave}
          onCancel={() => setEditing(false)}
          submitLabel="Save changes"
        />
      ) : (
        <>
          <ApplicationInfo application={application} />
          <div className="detail-actions">
            <button className="button-primary" onClick={() => setEditing(true)}>
              Edit
            </button>
            <ConfirmDeleteButton onConfirm={handleDelete} />
          </div>
          <CvSection application={application} updateApplication={updateApplication} />
          <InterviewList
            interviews={application.interviews}
            onAdd={addInterview}
            onUpdate={updateInterview}
            onDelete={deleteInterview}
          />
        </>
      )}
    </section>
  )
}
