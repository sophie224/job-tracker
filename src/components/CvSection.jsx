import { useCv, cvFileName } from '../hooks/useCv'
import ConfirmDeleteButton from './ConfirmDeleteButton'

export default function CvSection({ application, updateApplication }) {
  const { upload, download, remove, busy, error } = useCv(application, updateApplication)

  function handleFileChange(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (file) upload(file)
  }

  const fileInput = (
    <label className={`btn-secondary ${busy ? 'pointer-events-none opacity-60' : ''}`}>
      {busy === 'uploading' ? 'Uploading...' : application.cv_path ? 'Replace' : 'Upload CV'}
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
        disabled={!!busy}
        hidden
      />
    </label>
  )

  return (
    <section className="panel p-5 sm:p-6">
      <h2 className="text-lg font-semibold">CV for this application</h2>

      {application.cv_path ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2 text-sm font-medium">
            <span className="rounded bg-accent-soft px-1.5 py-0.5 text-[0.65rem] font-bold text-accent" aria-hidden="true">
              DOC
            </span>
            <span className="truncate">{cvFileName(application.cv_path)}</span>
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button className="btn-primary" onClick={download} disabled={!!busy}>
              {busy === 'downloading' ? 'Preparing...' : 'Download'}
            </button>
            {fileInput}
            <ConfirmDeleteButton onConfirm={remove} label="Remove" />
          </div>
        </div>
      ) : (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-line-strong bg-sunken p-4">
          <span className="text-sm text-muted">No CV uploaded. PDF or Word, up to 5 MB.</span>
          {fileInput}
        </div>
      )}

      {error && <p className="mt-3 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">{error}</p>}
    </section>
  )
}
