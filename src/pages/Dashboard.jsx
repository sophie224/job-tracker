import { Link } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import { useUpcomingInterviews } from '../hooks/useInterviews'
import { computeStats, countByStatus, countByWeek } from '../utils/dashboardStats'
import Band from '../components/Band'
import JourneyMap from '../components/JourneyMap'
import NextInterview from '../components/NextInterview'
import PageLoading from '../components/PageLoading'
import PageMessage from '../components/PageMessage'
import Reveal from '../components/Reveal'
import StatCard from '../components/StatCard'
import UpcomingInterviews from '../components/UpcomingInterviews'
import WeeklyChart from '../components/WeeklyChart'

const ADD_FORM = { add: true }

export default function Dashboard() {
  const { applications, loading, error, refetch } = useApplications()
  const upcoming = useUpcomingInterviews(5)

  if (loading) return <PageLoading>Loading dashboard...</PageLoading>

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
      <PageMessage title="Welcome to Job Tracker">
        <p>Your stats will show up here once you add applications.</p>
        <Link to="/applications" state={ADD_FORM} className="btn-primary btn-lg">Add your first application</Link>
      </PageMessage>
    )
  }

  const stats = computeStats(applications)
  const counts = countByStatus(applications)

  return (
    <>
      <Band className="overflow-hidden">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="headline text-[clamp(2.75rem,6.4vw,5.5rem)]">
              <span className="block animate-rise">{stats.applied} sent.</span>
              <span className="block animate-rise text-coral [animation-delay:90ms]">{stats.interviewing} interviewing.</span>
              <span className="block animate-rise [animation-delay:180ms]">{stats.offers} {stats.offers === 1 ? 'offer' : 'offers'}.</span>
            </h1>
            <Link to="/applications" state={ADD_FORM} className="btn-primary btn-lg mt-7 animate-rise [animation-delay:270ms]">Add application</Link>
          </div>
          <NextInterview interview={upcoming.interviews[0]} loading={upcoming.loading} error={upcoming.error} />
        </div>

        <div className="mt-8 lg:-mt-2">
          <JourneyMap
            stops={counts.slice(0, 4)}
            branch={counts[4]}
            label={counts.map((row) => `${row.label}: ${row.count}`).join(', ')}
          />
        </div>
      </Band>

      <section className="bg-band-soft text-band-ink">
        <Reveal as="dl" className="shell grid grid-cols-2 gap-6 py-7 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-band-line">
          <StatCard label="Total" value={stats.total} hint="including wishlist" />
          <StatCard label="Applied" value={stats.applied} hint="sent to companies" />
          <StatCard label="Interviewing" value={stats.interviewing} hint="right now" />
          <StatCard
            label="Response rate"
            value={stats.responseRate === null ? '—' : `${stats.responseRate}%`}
            hint="interview, offer or rejection"
          />
        </Reveal>
      </section>

      <div className="shell grid gap-12 py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-18 lg:py-14">
        <Reveal className="min-w-0"><WeeklyChart data={countByWeek(applications)} /></Reveal>
        <Reveal delay={120}><UpcomingInterviews {...upcoming} /></Reveal>
      </div>
    </>
  )
}
