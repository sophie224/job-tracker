import { useState } from 'react'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLocation, useNavigate } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import { useApplicationFilters } from '../hooks/useApplicationFilters'
import { useDraft } from '../hooks/useDraft'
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
import { t } from '../i18n'

export default function ApplicationsList() {
  usePageTitle(t('applications.title'))
  const { applications, loading, error, addApplication, updateApplication, refetch } =
    useApplications()
  const { filters, setFilter, clearFilters, isFiltered } = useApplicationFilters()
  const upcoming = useUpcomingInterviews(5)
  const location = useLocation()
  const navigate = useNavigate()
  const draft = useDraft('application-new')
  const [showForm, setShowForm] = useState(() => location.state?.add === true || draft.read() !== null)

  const visibleApplications = filterApplications(applications, filters)

  function closeForm() {
    draft.clear()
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
          <p>{t('applications.loadError', { message: error })}</p>
          <button className="btn-secondary" onClick={refetch}>{t('common.retry')}</button>
        </PageMessage>
      )
    }

    if (applications.length === 0) {
      return (
        <PageMessage title={t('applications.emptyTitle')}>
          <p>{t('applications.emptyText')}</p>
          <button className="btn-primary btn-lg" onClick={() => setShowForm(true)}>
            {t('applications.addFirst')}
          </button>
        </PageMessage>
      )
    }

    if (visibleApplications.length === 0) {
      return (
        <PageMessage>
          <p>{t('applications.noMatch')}</p>
          <button className="btn-secondary" onClick={clearFilters}>{t('applications.clearFilters')}</button>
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

  if (loading) return <PageLoading>{t('applications.loading')}</PageLoading>

  const total = applications.length
  const hasApplications = !error && total > 0
  const isEmpty = !error && total === 0
  const title = hasApplications ? t('applications.count', { count: total }) : t('applications.title')

  return (
    <>
      <Band>
        <PageHeader title={title}>
          {!isEmpty && (
            <button className="btn-primary btn-lg" onClick={() => setShowForm(true)}>{t('applications.add')}</button>
          )}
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
          <p className="mt-4 text-muted" role="status">{t('applications.showing', { visible: visibleApplications.length, total })}</p>
        )}
        {renderContent()}
      </div>

      <Modal
        open={showForm}
        onClose={closeForm}
        title={t('applications.add')}
        description={t('applications.addHint')}
      >
        <ApplicationForm draft={draft} onSubmit={handleAdd} onCancel={closeForm} submitLabel={t('applications.add')} />
      </Modal>
    </>
  )
}
