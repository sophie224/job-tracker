import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useApplication } from '../hooks/useApplication'
import { useDraft } from '../hooks/useDraft'
import { usePageTitle } from '../hooks/usePageTitle'
import { useAuth } from '../hooks/useAuth'
import ApplicationInfo from '../components/ApplicationInfo'
import ApplicationForm from '../components/ApplicationForm'
import Band from '../components/Band'
import ConfirmDeleteButton from '../components/ConfirmDeleteButton'
import CvSection from '../components/CvSection'
import InterviewList from '../components/InterviewList'
import Modal from '../components/Modal'
import StatusSelect from '../components/StatusSelect'
import PageHeader from '../components/PageHeader'
import PageLoading from '../components/PageLoading'
import PageMessage from '../components/PageMessage'
import Reveal from '../components/Reveal'
import StatusHistory from '../components/StatusHistory'
import StageProgress from '../components/StageProgress'
import { isDemoUser } from '../utils/demo'
import { t } from '../i18n'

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
  usePageTitle(application ? t('applications.positionAt', application) : t('applications.title'))
  const draft = useDraft(`application-${id}`)
  const [editing, setEditing] = useState(() => draft.read() !== null)

  function closeForm() {
    draft.clear()
    setEditing(false)
  }

  const backLink = (
    <Link
      to="/applications"
      className="inline-block rounded-lg py-1 font-semibold underline underline-offset-3"
    >
      {t('detail.back')}
    </Link>
  )

  if (loading) {
    return <PageLoading>{t('detail.loading')}</PageLoading>
  }

  if (error) {
    return (
      <PageMessage tone="error">
        <p>{t('detail.loadError', { message: error })}</p>
        <button className="btn-secondary" onClick={refetch}>{t('common.retry')}</button>
        {backLink}
      </PageMessage>
    )
  }

  if (!application) {
    return (
      <PageMessage title={t('detail.notFound')}>
        <p>{t('detail.notFoundText')}</p>
        {backLink}
      </PageMessage>
    )
  }

  async function handleSave(values) {
    const result = await updateApplication(values)
    if (!result.error) closeForm()
    return result
  }

  async function handleDelete() {
    const result = await deleteApplication()
    if (!result.error) navigate('/applications', { replace: true })
    return result
  }

  const interviewCount = application.interviews.length

  return (
    <>
      <Band>
        <div className="mb-3 text-band-muted">{backLink}</div>
        <PageHeader
          title={application.position}
          description={<span className="text-2xl font-semibold text-band-ink">{application.company}</span>}
        >
          <div className="flex flex-wrap items-start gap-2.5">
            <StatusSelect value={application.status} onChange={(status) => updateApplication({ status })} />
            <button className="btn-band" onClick={() => setEditing(true)}>{t('common.edit')}</button>
            <ConfirmDeleteButton
              className="btn-band"
              onConfirm={handleDelete}
              title={t('detail.deleteTitle')}
              description={t('detail.deleteText', { name: t('applications.positionAt', application) })}
              confirmLabel={t('detail.delete')}
            />
          </div>
        </PageHeader>
        <StageProgress status={application.status} interviewed={interviewCount > 0} />
      </Band>

      <div className="shell grid gap-12 py-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
        <Reveal className="flex flex-col gap-7 divide-y divide-line *:pb-7 *:last:pb-0">
          <ApplicationInfo application={application} />
          {!isDemoUser(user) && (
            <CvSection application={application} updateApplication={updateApplication} />
          )}
          <StatusHistory applicationId={application.id} currentStatus={application.status} />
        </Reveal>
        <Reveal delay={120}>
          <InterviewList
            application={application}
            onAdd={addInterview}
            onUpdate={updateInterview}
            onDelete={deleteInterview}
            startAdding={location.state?.addInterview === true}
          />
        </Reveal>
      </div>

      <Modal open={editing} onClose={closeForm} title={t('detail.edit')}>
        <ApplicationForm
          initialValues={application}
          draft={draft}
          onSubmit={handleSave}
          onCancel={closeForm}
          submitLabel={t('detail.save')}
        />
      </Modal>
    </>
  )
}
