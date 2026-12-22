import { useCv, cvFileName } from '../hooks/useCv'
import ConfirmDeleteButton from './ConfirmDeleteButton'
import PaperSheet from './PaperSheet'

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
    <section>
      <h2 className="section-title">CV for this application</h2>

      {application.cv_path ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-4 font-semibold">
            <svg viewBox="-4 -4 90 114" className="h-18 w-15 shrink-0" aria-hidden="true">
              <path d="M4 2l82 5-6 102-82-5z" className="fill-paper-edge" />
              <PaperSheet width={82} height={106} title="CV" lines={[56, 56, 38, 50]} />
            </svg>
            <span className="truncate">{cvFileName(application.cv_path)}</span>
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button className="btn-ink" onClick={download} disabled={!!busy}>
              {busy === 'downloading' ? 'Preparing...' : 'Download'}
            </button>
            {fileInput}
            <ConfirmDeleteButton
              onConfirm={remove}
              label="Remove"
              title="Remove this CV?"
              description="The file will be deleted from your storage. You can upload a new one any time."
              confirmLabel="Remove CV"
            />
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border-2 border-dashed border-line-strong p-4">
          <span className="text-muted">No CV uploaded. PDF or Word, up to 5 MB.</span>
          {fileInput}
        </div>
      )}

      {error && <p className="notice-error mt-3">{error}</p>}
    </section>
  )
}
