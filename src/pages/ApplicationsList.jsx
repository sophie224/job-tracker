import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import { useApplicationFilters } from '../hooks/useApplicationFilters'
import { useUpcomingInterviews } from '../hooks/useInterviews'
import { filterApplications } from '../utils/filterApplications'
import ApplicationCard from '../components/ApplicationCard'
import ApplicationFilters from '../components/ApplicationFilters'
import Band from '../components/Band'
import Reveal from '../components/Reveal'
import UpcomingInterviews from '../components/UpcomingInterviews'
import ApplicationForm from '../components/ApplicationForm'
import Modal from '../components/Modal'
import PageHeader from '../components/PageHeader'
import PageLoading from '../components/PageLoading'
import PageMessage from '../components/PageMessage'

export default function ApplicationsList() {
  const { applications, loading, error, addApplication, updateApplication, refetch } =
    useApplications()
  const { filters, setFilter, clearFilters, isFiltered } = useApplicationFilters()
  const upcoming = useUpcomingInterviews(5)
  const location = useLocation()
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(location.state?.add === true)

  const visibleApplications = filterApplications(applications, filters)

  function closeForm() {
    setShowForm(false)
    if (location.state?.add) navigate({ search: location.search }, { replace: true })
  }

  async function handleAdd(values) {
    const result = await addApplication(values)
    if (!result.error) closeForm()
    return result
  }

  function renderContent() {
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
        <PageMessage title="No applications yet">
          <p>Save a job you like, or one you already applied to, and track it from here.</p>
          <button className="btn-primary btn-lg" onClick={() => setShowForm(true)}>
            Add your first application
          </button>
        </PageMessage>
      )
    }

    if (visibleApplications.length === 0) {
      return (
        <PageMessage>
          <p>No applications match your search.</p>
          <button className="btn-secondary" onClick={clearFilters}>Clear filters</button>
        </PageMessage>
      )
    }

    return (
      <ul className="mt-2.5">
        {visibleApplications.map((application, index) => (
          <ApplicationCard
            key={application.id}
            application={application}
            delay={Math.min(index, 6) * 60}
            onStatusChange={(status) => updateApplication(application.id, { status })}
          />
        ))}
      </ul>
    )
  }

  if (loading) return <PageLoading>Loading applications...</PageLoading>

  const total = applications.length
  const hasApplications = !error && total > 0
  const title = hasApplications ? `${total} ${total === 1 ? 'application' : 'applications'}` : 'Applications'

  return (
    <>
      <Band>
        <PageHeader title={title}>
          <button className="btn-primary btn-lg" onClick={() => setShowForm(true)}>Add application</button>
        </PageHeader>
        {hasApplications && (
          <div className="mt-8 animate-rise [animation-delay:120ms]">
            <UpcomingInterviews {...upcoming} onBand />
          </div>
        )}
      </Band>

      <div className="shell w-full py-8 lg:pb-16">
        {hasApplications && (
          <Reveal>
            <ApplicationFilters filters={filters} onChange={setFilter} />
          </Reveal>
        )}
        {hasApplications && isFiltered && visibleApplications.length > 0 && (
          <p className="mt-4 text-muted" role="status">Showing {visibleApplications.length} of {total}</p>
        )}
        {renderContent()}
      </div>

      <Modal
        open={showForm}
        onClose={closeForm}
        title="Add application"
        description="Only company and position are required. You can fill in the rest later."
      >
        <ApplicationForm onSubmit={handleAdd} onCancel={closeForm} submitLabel="Add application" />
      </Modal>
    </>
  )
}
