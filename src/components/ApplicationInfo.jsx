import { formatDate } from '../utils/formatDate'
import { t } from '../i18n'

function Fact({ label, children }) {
  return (
    <div className="min-w-0">
      <dt className="text-muted">{label}</dt>
      <dd className="text-xl font-bold break-words">{children}</dd>
    </div>
  )
}

function siteName(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export default function ApplicationInfo({ application }) {
  const { location, salary, job_url, applied_at, notes, created_at } = application

  return (
    <div>
      <dl className="grid gap-x-8 gap-y-5 grid-cols-2 xl:grid-cols-3">
        <Fact label={t('form.location')}>{location || '—'}</Fact>
        <Fact label={t('form.salary')}>{salary || '—'}</Fact>
        <Fact label={t('form.appliedOn')}>{applied_at ? formatDate(applied_at) : '—'}</Fact>
        <Fact label={t('detail.added')}>{formatDate(created_at)}</Fact>
        <Fact label={t('applications.posting')}>
          {job_url ? (
            <a href={job_url} target="_blank" rel="noreferrer" className="text-link">{siteName(job_url)}</a>
          ) : (
            '—'
          )}
        </Fact>
      </dl>

      <h2 className="section-title mt-7 border-t border-line pt-7">{t('common.notes')}</h2>
      {notes ? (
        <p className="mt-2.5 max-w-prose break-words whitespace-pre-wrap">{notes}</p>
      ) : (
        <p className="mt-2.5 text-muted">{t('detail.noNotes')}</p>
      )}
    </div>
  )
}
