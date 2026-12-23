import { useCv, cvFileName } from '../hooks/useCv'
import ConfirmDeleteButton from './ConfirmDeleteButton'
import PaperSheet from './PaperSheet'
import { t } from '../i18n'

export default function CvSection({ application, updateApplication }) {
  const { upload, download, remove, busy, error } = useCv(application, updateApplication)

  function handleFileChange(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (file) upload(file)
  }

  const fileInput = (
    <label className={`btn-secondary ${busy ? 'pointer-events-none opacity-60' : ''}`}>
      {busy === 'uploading' ? t('cv.uploading') : application.cv_path ? t('cv.replace') : t('cv.upload')}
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
      <h2 className="section-title">{t('cv.title')}</h2>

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
              {busy === 'downloading' ? t('cv.preparing') : t('cv.download')}
            </button>
            {fileInput}
            <ConfirmDeleteButton
              onConfirm={remove}
              label={t('cv.remove')}
              title={t('cv.removeTitle')}
              description={t('cv.removeText')}
              confirmLabel={t('cv.removeConfirm')}
            />
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border-2 border-dashed border-line-strong p-4">
          <span className="text-muted">{t('cv.empty')}</span>
          {fileInput}
        </div>
      )}

      {error && <p className="notice-error mt-3">{error}</p>}
    </section>
  )
}
