import { Link } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import { computeStats, countByStatus, countByWeek } from '../utils/dashboardStats'
import StatCard from '../components/StatCard'
import WeeklyChart from '../components/WeeklyChart'
import StatusPipeline from '../components/StatusPipeline'
import NextInterview from '../components/NextInterview'
import Icon from '../components/Icon'
import PageHeader from '../components/PageHeader'
import PageMessage from '../components/PageMessage'

export default function Dashboard() {
  const { applications, loading, error, refetch } = useApplications()

  if (loading) return <PageMessage>Loading dashboard...</PageMessage>

  if (error) {
    return (
      <PageMessage tone="error">
        <p>Couldn't load your data: {error}</p>
        <button className="btn-secondary" onClick={refetch}>Retry</button>
      </PageMessage>
    )
  }

  if (applications.length === 0) {
    return (
      <PageMessage title="Welcome to Job Tracker" icon="briefcase">
        <p>Your stats will show up here once you add applications.</p>
        <Link to="/applications" className="btn-primary">Add your first application</Link>
      </PageMessage>
    )
  }

  const stats = computeStats(applications)

  return (
    <section className="flex flex-col gap-5">
      <PageHeader
        title="Dashboard"
        description={`${stats.applied} sent, ${stats.interviewing} interviewing, ${stats.offers} ${
          stats.offers === 1 ? 'offer' : 'offers'
        }.`}
      >
        <Link to="/applications" className="btn-primary">
          <Icon name="list" />
          View applications
        </Link>
      </PageHeader>

      <StatusPipeline data={countByStatus(applications)} />

      <div className="panel grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
        <StatCard label="Total" value={stats.total} hint="including wishlist" />
        <StatCard label="Applied" value={stats.applied} hint="sent to companies" />
        <StatCard label="Interviewing" value={stats.interviewing} />
        <StatCard
          label="Response rate"
          value={stats.responseRate === null ? '—' : `${stats.responseRate}%`}
          hint="interview, offer or rejection"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
        <WeeklyChart data={countByWeek(applications)} />
        <NextInterview />
      </div>
    </section>
  )
}
