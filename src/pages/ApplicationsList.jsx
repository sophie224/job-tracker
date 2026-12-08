import { useState } from 'react'
import { useApplications } from '../hooks/useApplications'
import { useApplicationFilters } from '../hooks/useApplicationFilters'
import { filterApplications } from '../utils/filterApplications'
import ApplicationCard from '../components/ApplicationCard'
import ApplicationFilters from '../components/ApplicationFilters'
import UpcomingInterviews from '../components/UpcomingInterviews'
import ApplicationForm from '../components/ApplicationForm'
import Icon from '../components/Icon'
import Modal from '../components/Modal'
import PageHeader from '../components/PageHeader'
import PageMessage from '../components/PageMessage'

export default function ApplicationsList() {
  const { applications, loading, error, addApplication, updateApplication, refetch } =
    useApplications()
  const { filters, setFilter, clearFilters, isFiltered } = useApplicationFilters()
  const [showForm, setShowForm] = useState(false)

  const visibleApplications = filterApplications(applications, filters)

  async function handleAdd(values) {
    const result = await addApplication(values)
    if (!result.error) setShowForm(false)
    return result
  }

  function renderContent() {
    if (loading) {
      return <PageMessage>Loading applications...</PageMessage>
    }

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
        <PageMessage title="No applications yet" icon="briefcase">
          <p>Save a job you like, or one you already applied to, and track it from here.</p>
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            <Icon name="plus" />
            Add your first application
          </button>
        </PageMessage>
      )
    }

    if (visibleApplications.length === 0) {
      return (
        <PageMessage icon="search">
          <p>No applications match your search.</p>
          <button className="btn-secondary" onClick={clearFilters}>Clear filters</button>
        </PageMessage>
      )
    }

    return (
      <div className="flex flex-col gap-2.5">
        {visibleApplications.map((application) => (
          <ApplicationCard
            key={application.id}
            application={application}
            onStatusChange={(status) => updateApplication(application.id, { status })}
          />
        ))}
      </div>
    )
  }

  const count = loading || error
    ? null
    : isFiltered
      ? `${visibleApplications.length} of ${applications.length}`
      : applications.length

  return (
    <section>
      <PageHeader title="Applications" count={count}>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Icon name="plus" />
          Add application
        </button>
      </PageHeader>

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title="New application"
        description="Only company and position are required. You can fill in the rest later."
      >
        <ApplicationForm
          onSubmit={handleAdd}
          onCancel={() => setShowForm(false)}
          submitLabel="Add application"
        />
      </Modal>

      {!loading && !error && applications.length > 0 && (
        <div className="mb-5 flex flex-col gap-4">
          <UpcomingInterviews />
          <ApplicationFilters filters={filters} onChange={setFilter} />
        </div>
      )}

      {renderContent()}
    </section>
  )
}
