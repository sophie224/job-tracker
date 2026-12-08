import { formatDate } from '../utils/formatDate'

function Fact({ label, children, wide = false }) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <dt className="text-xs font-medium text-muted">{label}</dt>
      <dd className="mt-0.5 font-medium break-words text-ink">{children}</dd>
    </div>
  )
}

export default function ApplicationInfo({ application }) {
  const { location, salary, job_url, applied_at, notes, created_at } = application

  return (
    <div className="panel p-5 sm:p-6">
      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        <Fact label="Location">{location || '—'}</Fact>
        <Fact label="Salary">{salary || '—'}</Fact>
        <Fact label="Applied on">{applied_at ? formatDate(applied_at) : '—'}</Fact>
        <Fact label="Added to tracker">{formatDate(created_at)}</Fact>
        <Fact label="Job posting" wide>
          {job_url ? (
            <a href={job_url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
              {job_url}
            </a>
          ) : (
            '—'
          )}
        </Fact>
      </dl>

      <h2 className="mt-6 border-t border-line pt-5 text-base font-semibold">Notes</h2>
      {notes ? (
        <p className="mt-2 max-w-prose text-sm leading-relaxed whitespace-pre-wrap text-ink-soft">{notes}</p>
      ) : (
        <p className="mt-2 text-sm text-faint">No notes yet.</p>
      )}
    </div>
  )
}
