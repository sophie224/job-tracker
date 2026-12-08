import { useState } from 'react'
import { useApplications } from '../hooks/useApplications'
import { useApplicationFilters } from '../hooks/useApplicationFilters'
import { filterApplications } from '../utils/filterApplications'
import ApplicationCard from '../components/ApplicationCard'
import ApplicationFilters from '../components/ApplicationFilters'
import UpcomingInterviews from '../components/UpcomingInterviews'
import ApplicationForm from '../components/ApplicationForm'
import './ApplicationsList.css'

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
      return <p className="list-message">Loading applications...</p>
    }

    if (error) {
      return (
        <div className="list-message list-error">
          <p>Couldn't load applications: {error}</p>
          <button className="button-secondary" onClick={refetch}>Retry</button>
        </div>
      )
    }

    if (applications.length === 0) {
      return (
        <div className="list-message">
          <p>No applications yet.</p>
          {!showForm && (
            <button className="button-primary" onClick={() => setShowForm(true)}>
              Add your first application
            </button>
          )}
        </div>
      )
    }

    if (visibleApplications.length === 0) {
      return (
        <div className="list-message">
          <p>No applications match your search.</p>
          <button className="button-secondary" onClick={clearFilters}>Clear filters</button>
        </div>
      )
    }

    return (
      <div className="applications-grid">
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

  return (
    <section>
      <header className="list-header">
        <h1>
          Applications
          {!loading && !error && (
            <span className="list-count">
              {isFiltered
                ? `${visibleApplications.length} of ${applications.length}`
                : applications.length}
            </span>
          )}
        </h1>
        {!showForm && (
          <button className="button-primary" onClick={() => setShowForm(true)}>
            + Add application
          </button>
        )}
      </header>

      {showForm && (
        <div className="list-form">
          <h2>New application</h2>
          <ApplicationForm
            onSubmit={handleAdd}
            onCancel={() => setShowForm(false)}
            submitLabel="Add application"
          />
        </div>
      )}

      {!loading && !error && applications.length > 0 && (
        <>
          <UpcomingInterviews />
          <ApplicationFilters filters={filters} onChange={setFilter} />
        </>
      )}

      {renderContent()}
    </section>
  )
}
