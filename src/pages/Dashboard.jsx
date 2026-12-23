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
import { t } from '../i18n'

const ADD_FORM = { add: true }

export default function Dashboard() {
  const { applications, loading, error, refetch } = useApplications()
  const upcoming = useUpcomingInterviews(5)

  if (loading) return <PageLoading>{t('dashboard.loading')}</PageLoading>

  if (error) {
    return (
      <PageMessage tone="error">
        <p>{t('dashboard.loadError', { message: error })}</p>
        <button className="btn-secondary" onClick={refetch}>{t('common.retry')}</button>
      </PageMessage>
    )
  }

  if (applications.length === 0) {
    return (
      <PageMessage title={t('dashboard.welcome')}>
        <p>{t('dashboard.welcomeText')}</p>
        <Link to="/applications" state={ADD_FORM} className="btn-primary btn-lg">{t('applications.addFirst')}</Link>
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
              <span className="block animate-rise">{t('dashboard.sent', { count: stats.applied })}</span>
              <span className="block animate-rise text-coral [animation-delay:90ms]">{t('dashboard.interviewing', { count: stats.interviewing })}</span>
              <span className="block animate-rise [animation-delay:180ms]">{t('dashboard.offers', { count: stats.offers })}</span>
            </h1>
            <Link to="/applications" state={ADD_FORM} className="btn-primary btn-lg mt-7 animate-rise [animation-delay:270ms]">{t('applications.add')}</Link>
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
          <StatCard label={t('dashboard.total')} value={stats.total} hint={t('dashboard.totalHint')} />
          <StatCard label={t('status.applied')} value={stats.applied} hint={t('dashboard.appliedHint')} />
          <StatCard label={t('dashboard.interviewingLabel')} value={stats.interviewing} hint={t('dashboard.interviewingHint')} />
          <StatCard
            label={t('dashboard.responseRate')}
            value={stats.responseRate === null ? '—' : `${stats.responseRate}%`}
            hint={t('dashboard.responseRateHint')}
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
