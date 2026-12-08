import { Link } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import { computeStats, countByStatus, countByWeek } from '../utils/dashboardStats'
import StatCard from '../components/StatCard'
import WeeklyChart from '../components/WeeklyChart'
import StatusBreakdown from '../components/StatusBreakdown'
import NextInterview from '../components/NextInterview'
import './Dashboard.css'

export default function Dashboard() {
  const { applications, loading, error, refetch } = useApplications()

  if (loading) return <p className="dashboard-message">Loading dashboard...</p>

  if (error) {
    return (
      <div className="dashboard-message dashboard-error">
        <p>Couldn't load your data: {error}</p>
        <button className="button-secondary" onClick={refetch}>Retry</button>
      </div>
    )
  }

  if (applications.length === 0) {
    return (
      <div className="dashboard-message">
        <h1>Welcome to Job Tracker</h1>
        <p>Your stats will show up here once you add applications.</p>
        <Link to="/applications" className="button-primary">Add your first application</Link>
      </div>
    )
  }

  const stats = computeStats(applications)

  return (
    <section className="dashboard">
      <h1>Dashboard</h1>

      <div className="stat-row">
        <StatCard label="Total" value={stats.total} hint="including wishlist" />
        <StatCard label="Applied" value={stats.applied} hint="sent to companies" />
        <StatCard label="Interviewing" value={stats.interviewing} />
        <StatCard label="Offers" value={stats.offers} />
        <StatCard
          label="Response rate"
          value={stats.responseRate === null ? '—' : `${stats.responseRate}%`}
          hint="interview, offer or rejection"
        />
      </div>

      <div className="dashboard-grid">
        <WeeklyChart data={countByWeek(applications)} />
        <StatusBreakdown data={countByStatus(applications)} />
      </div>

      <NextInterview />
    </section>
  )
}
